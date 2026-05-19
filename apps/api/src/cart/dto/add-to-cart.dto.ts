import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class AddToCartDto {
  @IsString()
  @IsNotEmpty({ message: 'Product ID is required' })
  productId!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  quantity?: number;
}
