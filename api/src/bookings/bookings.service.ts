import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  // Convert HH:mm into a Date value suitable for PostgreSQL @db.Time(0).
  private convertTimeToDate(time: string): Date {
    const [hours, minutes] = time.split(':').map(Number);

    return new Date(
      Date.UTC(1970, 0, 1, hours, minutes, 0),
    );
  }

  // A logged-in user creates a confirmed booking.
  async create(userId: number, dto: CreateBookingDto) {
    const startMinutes =
      Number(dto.startTime.split(':')[0]) * 60 +
      Number(dto.startTime.split(':')[1]);

    const endMinutes =
      Number(dto.endTime.split(':')[0]) * 60 +
      Number(dto.endTime.split(':')[1]);

    if (endMinutes <= startMinutes) {
      throw new BadRequestException(
        'The booking end time must be later than the start time',
      );
    }

    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space) {
      throw new NotFoundException('Study space not found');
    }

    if (!space.isActive) {
      throw new BadRequestException(
        'This study space is currently unavailable',
      );
    }

    const bookingDate = new Date(`${dto.date}T00:00:00.000Z`);
    const startTime = this.convertTimeToDate(dto.startTime);
    const endTime = this.convertTimeToDate(dto.endTime);

    // Find an existing confirmed booking that overlaps this time.
    const conflictingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: bookingDate,
        status: BookingStatus.CONFIRMED,
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    });

    if (conflictingBooking) {
      throw new ConflictException(
        'This study space is already booked for the selected time',
      );
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: bookingDate,
        startTime,
        endTime,
        status: BookingStatus.CONFIRMED,
      },
      include: {
        space: true,
      },
    });
  }

  // A librarian views all bookings.
  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        space: true,
      },
      orderBy: [
        { date: 'asc' },
        { startTime: 'asc' },
      ],
    });
  }
}