import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator';

export class AddToCartDto {
  @IsString()
  @IsNotEmpty({ message: 'productId is required' })
  productId: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  quantity?: number = 1;

  @IsOptional()
  @IsString()
  delivery?: string = 'Monthly subscription';

  @IsOptional()
  @IsString()
  guestSessionId?: string;
}
