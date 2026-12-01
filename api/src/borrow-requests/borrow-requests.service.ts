import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  // A patron submits a request for a book.
  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    if (book.availableCopies < 1) {
      throw new ConflictException('No copies of this book are currently available');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  // A librarian views all borrow requests.
  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        requestDate: 'desc',
      },
    });
  }

  // A librarian updates a request's status.
  async update(id: number, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    const allowedTransitions: Record<BorrowStatus, BorrowStatus[]> = {
      REQUESTED: ['APPROVED', 'CANCELLED'],
      APPROVED: ['BORROWED', 'CANCELLED'],
      BORROWED: ['OVERDUE', 'RETURNED'],
      OVERDUE: ['RETURNED'],
      RETURNED: [],
      CANCELLED: [],
    };

    if (!allowedTransitions[request.status].includes(dto.status)) {
      throw new BadRequestException(
        `Cannot change borrow request from ${request.status} to ${dto.status}`,
      );
    }

    // Issuing a book requires a future due date and an available copy.
    if (dto.status === BorrowStatus.BORROWED) {
      if (!dto.dueDate) {
        throw new BadRequestException(
          'A due date is required when issuing a book',
        );
      }

      const dueDate = new Date(dto.dueDate);

      if (dueDate <= new Date()) {
        throw new BadRequestException('The due date must be in the future');
      }

      return this.prisma.$transaction(async (transaction) => {
        const stockUpdate = await transaction.book.updateMany({
          where: {
            id: request.bookId,
            availableCopies: { gt: 0 },
          },
          data: {
            availableCopies: { decrement: 1 },
          },
        });

        if (stockUpdate.count === 0) {
          throw new ConflictException('No copies of this book are currently available');
        }

        return transaction.borrowRequest.update({
          where: { id },
          data: {
            status: BorrowStatus.BORROWED,
            dueDate,
          },
        });
      });
    }

    // A librarian can mark a borrowed book overdue after its due date.
    if (dto.status === BorrowStatus.OVERDUE) {
      if (!request.dueDate || new Date() <= request.dueDate) {
        throw new BadRequestException(
          'A book can only be marked overdue after its due date',
        );
      }

      return this.prisma.borrowRequest.update({
        where: { id },
        data: { status: BorrowStatus.OVERDUE },
      });
    }

    // Returning a book records the actual return date and calculates its fine.
    if (dto.status === BorrowStatus.RETURNED) {
      if (!request.dueDate) {
        throw new BadRequestException('The borrow request has no due date');
      }

      const returnDate = new Date();
      const fineAmount = calculateFine(request.dueDate, returnDate);

      return this.prisma.$transaction(async (transaction) => {
        const updatedRequest = await transaction.borrowRequest.update({
          where: { id },
          data: {
            status: BorrowStatus.RETURNED,
            returnDate,
            fineAmount,
          },
        });

        await transaction.book.update({
          where: { id: request.bookId },
          data: {
            availableCopies: { increment: 1 },
          },
        });

        return updatedRequest;
      });
    }

    // Approval and cancellation do not change the book stock.
    return this.prisma.borrowRequest.update({
      where: { id },
      data: { status: dto.status },
    });
  }
}