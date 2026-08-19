import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { PromotionsService } from './promotions.service';
import {
  CreateOfferDto,
  CreatePromoCodeDto,
  UpdateOfferDto,
  UpdatePromoCodeDto,
  ValidatePromoCodeDto,
} from './dto';
import { Public } from '../common/decorators/public.decorator';

@Controller()
export class PromotionsController {
  constructor(private readonly promotionsService: PromotionsService) {}

  // ─── OFFERS ──────────────────────────────────────────────────

  @Public()
  @Get('offers')
  async findAllOffers() {
    return this.promotionsService.findAllOffers();
  }

  @Public()
  @Get('offers/:id')
  async findOneOffer(@Param('id') id: string) {
    return this.promotionsService.findOneOffer(id);
  }

  @Public()
  @Post('offers')
  @HttpCode(HttpStatus.CREATED)
  async createOffer(@Body() dto: CreateOfferDto) {
    return this.promotionsService.createOffer(dto);
  }

  @Public()
  @Patch('offers/:id')
  async updateOffer(@Param('id') id: string, @Body() dto: UpdateOfferDto) {
    return this.promotionsService.updateOffer(id, dto);
  }

  @Public()
  @Delete('offers/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteOffer(@Param('id') id: string) {
    return this.promotionsService.deleteOffer(id);
  }

  // ─── PROMO CODES ─────────────────────────────────────────────

  @Public()
  @Get('promo-codes')
  async findAllPromoCodes() {
    return this.promotionsService.findAllPromoCodes();
  }

  @Public()
  @Get('promo-codes/:id')
  async findOnePromoCode(@Param('id') id: string) {
    return this.promotionsService.findOnePromoCode(id);
  }

  @Public()
  @Post('promo-codes')
  @HttpCode(HttpStatus.CREATED)
  async createPromoCode(@Body() dto: CreatePromoCodeDto) {
    return this.promotionsService.createPromoCode(dto);
  }

  @Public()
  @Post('promo-codes/validate')
  async validatePromoCode(@Body() dto: ValidatePromoCodeDto) {
    return this.promotionsService.validatePromoCode(dto);
  }

  @Public()
  @Patch('promo-codes/:id')
  async updatePromoCode(
    @Param('id') id: string,
    @Body() dto: UpdatePromoCodeDto,
  ) {
    return this.promotionsService.updatePromoCode(id, dto);
  }

  @Public()
  @Delete('promo-codes/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletePromoCode(@Param('id') id: string) {
    return this.promotionsService.deletePromoCode(id);
  }

  // ─── MARKETING OVERVIEW ──────────────────────────────────────

  @Public()
  @Get('marketing/stats')
  async getStats() {
    return this.promotionsService.getStats();
  }
}
