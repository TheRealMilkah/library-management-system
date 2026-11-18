import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  author: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  isbn: string;

  @IsInt()
  @Min(1)
  @Max(10000)
  totalCopies: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10000)
  availableCopies?: number;

  @IsInt()
  @Min(1)
  genreId: number;
}