
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { FindBooksDto } from './dto/find-books.dto';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createBookDto: CreateBookDto) {
    const {
      genreId,
      totalCopies,
      availableCopies,
      ...bookData
    } = createBookDto;

    const genre = await this.prisma.genre.findUnique({
      where: { id: genreId },
    });

    if (!genre) {
      throw new NotFoundException(`Genre with ID ${genreId} not found`);
    }

    const copiesAvailable = availableCopies ?? totalCopies;

    if (copiesAvailable > totalCopies) {
      throw new ConflictException(
        'Available copies cannot exceed total copies',
      );
    }

    try {
      return await this.prisma.book.create({
        data: {
          ...bookData,
          totalCopies,
          availableCopies: copiesAvailable,
          genreId,
        },
        include: { genre: true },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('A book with this ISBN already exists');
      }

      throw error;
    }
  }

  async findAll(findBooksDto: FindBooksDto) {
    const {
      genreId,
      search,
      page = 1,
      limit = 10,
    } = findBooksDto;

    const where: Prisma.BookWhereInput = {
      ...(genreId !== undefined && { genreId }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { author: { contains: search, mode: 'insensitive' } },
          { isbn: { contains: search, mode: 'insensitive' } },
        ],
      }),
    };

    const [books, total] = await this.prisma.$transaction([
      this.prisma.book.findMany({
        where,
        include: { genre: true },
        orderBy: { title: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.book.count({ where }),
    ]);

    return {
      data: books,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: { genre: true },
    });

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    return book;
  }

  async update(id: number, updateBookDto: UpdateBookDto) {
    const existingBook = await this.findOne(id);

    const totalCopies =
      updateBookDto.totalCopies ?? existingBook.totalCopies;

    const availableCopies =
      updateBookDto.availableCopies ?? existingBook.availableCopies;

    if (availableCopies > totalCopies) {
      throw new ConflictException(
        'Available copies cannot exceed total copies',
      );
    }

    if (updateBookDto.genreId !== undefined) {
      const genre = await this.prisma.genre.findUnique({
        where: { id: updateBookDto.genreId },
      });

      if (!genre) {
        throw new NotFoundException(
          `Genre with ID ${updateBookDto.genreId} not found`,
        );
      }
    }

    try {
      return await this.prisma.book.update({
        where: { id },
        data: updateBookDto,
        include: { genre: true },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('A book with this ISBN already exists');
      }

      throw error;
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.book.delete({
      where: { id },
    });

    return { message: `Book with ID ${id} deleted successfully` };
  }
}
