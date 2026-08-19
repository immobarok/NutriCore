import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto, MergeCartDto, UpdateCartItemDto } from './dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Public()
  @Get()
  async getCart(
    @CurrentUser('id') userId?: string,
    @Headers('x-guest-session-id') headerSessionId?: string,
    @Query('guestSessionId') querySessionId?: string,
  ) {
    const guestSessionId = headerSessionId || querySessionId;
    return this.cartService.getCart(userId, guestSessionId);
  }

  @Public()
  @Post('items')
  async addItem(
    @Body() dto: AddToCartDto,
    @CurrentUser('id') userId?: string,
    @Headers('x-guest-session-id') headerSessionId?: string,
  ) {
    const guestSessionId = dto.guestSessionId || headerSessionId;
    return this.cartService.addItem(userId, guestSessionId, dto);
  }

  @Public()
  @Patch('items/:itemId')
  async updateItem(
    @Param('itemId') itemId: string,
    @Body() dto: UpdateCartItemDto,
    @CurrentUser('id') userId?: string,
    @Headers('x-guest-session-id') headerSessionId?: string,
    @Query('guestSessionId') querySessionId?: string,
  ) {
    const guestSessionId = headerSessionId || querySessionId;
    return this.cartService.updateItem(userId, guestSessionId, itemId, dto);
  }

  @Public()
  @Delete('items/:itemId')
  async removeItem(
    @Param('itemId') itemId: string,
    @CurrentUser('id') userId?: string,
    @Headers('x-guest-session-id') headerSessionId?: string,
    @Query('guestSessionId') querySessionId?: string,
  ) {
    const guestSessionId = headerSessionId || querySessionId;
    return this.cartService.removeItem(userId, guestSessionId, itemId);
  }

  @Public()
  @Delete()
  async clearCart(
    @CurrentUser('id') userId?: string,
    @Headers('x-guest-session-id') headerSessionId?: string,
    @Query('guestSessionId') querySessionId?: string,
  ) {
    const guestSessionId = headerSessionId || querySessionId;
    return this.cartService.clearCart(userId, guestSessionId);
  }

  @Public()
  @Post('merge')
  async mergeCart(
    @Body() dto: MergeCartDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.cartService.mergeCart(userId, dto.guestSessionId);
  }
}
