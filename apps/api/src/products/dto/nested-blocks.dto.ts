import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class ProductImageDto {
  @IsString()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsOptional()
  alt?: string;

  @IsInt()
  @IsOptional()
  order?: number = 0;
}

export class ProductBenefitDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsOptional()
  icon?: string;
}

export class IngredientDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsOptional()
  molecularImage?: string;

  @IsString()
  @IsNotEmpty()
  activationTimeline: string;
}

export class TimeBasedBenefitDto {
  @IsString()
  @IsNotEmpty()
  weekLabel: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsInt()
  @IsOptional()
  order?: number = 0;
}

export class AdditionalDescriptionDto {
  @IsString()
  @IsNotEmpty()
  icon: string;

  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsNotEmpty()
  description: string;
}

export class CompetitorDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  logo?: string;

  @IsInt()
  @IsOptional()
  order?: number = 0;
}

export class FeatureDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @IsOptional()
  order?: number = 0;
}

export class ComparisonValueDto {
  @IsString()
  @IsNotEmpty()
  featureName: string;

  @IsString()
  @IsNotEmpty()
  competitorName: string;

  @IsBoolean()
  hasFeature: boolean;
}

export class ComparisonTableDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CompetitorDto)
  competitors: CompetitorDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FeatureDto)
  features: FeatureDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ComparisonValueDto)
  @IsOptional()
  values?: ComparisonValueDto[];
}
