import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  AdditionalDescriptionDto,
  ComparisonTableDto,
  IngredientDto,
  ProductBenefitDto,
  ProductImageDto,
  TimeBasedBenefitDto,
} from './nested-blocks.dto';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  title: string;

  @IsString()
  @IsOptional()
  slug?: string;

  @IsString()
  @IsOptional()
  badge?: string;

  @IsString()
  @IsNotEmpty({ message: 'Description is required' })
  description: string;

  @IsString()
  @IsOptional()
  shortDescription?: string;

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  price: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  compareAtPrice?: number;

  @IsString()
  @IsOptional()
  priceNote?: string = 'per month';

  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  stock?: number = 0;

  @IsString()
  @IsNotEmpty({ message: 'CategoryId is required' })
  categoryId: string;

  @IsString()
  @IsNotEmpty({ message: 'Thumbnail image is required' })
  thumbnailImage: string;

  @IsString()
  @IsOptional()
  thumbnailVideo?: string;

  @IsString()
  @IsOptional()
  howToUse?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  // Nested blocks
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductImageDto)
  @IsOptional()
  images?: ProductImageDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductBenefitDto)
  @IsOptional()
  benefits?: ProductBenefitDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => IngredientDto)
  @IsOptional()
  ingredients?: IngredientDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TimeBasedBenefitDto)
  @IsOptional()
  timeBasedBenefits?: TimeBasedBenefitDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AdditionalDescriptionDto)
  @IsOptional()
  additionalDescriptions?: AdditionalDescriptionDto[];

  @ValidateNested()
  @Type(() => ComparisonTableDto)
  @IsOptional()
  comparisonTable?: ComparisonTableDto;
}
