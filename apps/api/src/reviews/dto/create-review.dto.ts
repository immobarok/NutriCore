import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateReviewDto {
  @IsString()
  @IsNotEmpty({ message: 'productId is required' })
  productId: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(5)
  rating: number;

  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsNotEmpty({ message: 'Review content is required' })
  content: string;

  @IsString()
  @IsNotEmpty({ message: 'Author name is required' })
  authorName: string;

  @IsEmail()
  @IsOptional()
  authorEmail?: string;

  @IsString()
  @IsOptional()
  country?: string = 'US';

  @IsBoolean()
  @IsOptional()
  isVerified?: boolean = false;
}
