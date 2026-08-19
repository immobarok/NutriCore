import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class ValidatePromoCodeDto {
  @IsString()
  @IsNotEmpty({ message: 'Promo code is required' })
  code: string;

  @Type(() => Number)
  @IsNumber()
  @Min(0)
  orderAmount: number;
}
