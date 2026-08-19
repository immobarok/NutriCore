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
  Query,
} from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import {
  CreateReviewDto,
  ReviewQueryDto,
  UpdateReviewDto,
  VoteReviewDto,
} from './dto';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Public()
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() dto: CreateReviewDto,
    @CurrentUser('id') userId?: string,
  ) {
    return this.reviewsService.create(userId, dto);
  }

  @Public()
  @Get()
  async findAll(@Query() query: ReviewQueryDto) {
    return this.reviewsService.findAll(query);
  }

  @Public()
  @Get('stats')
  async getStats() {
    return this.reviewsService.getStats();
  }

  @Public()
  @Get('product/:idOrSlug')
  async findByProduct(
    @Param('idOrSlug') idOrSlug: string,
    @Query() query: ReviewQueryDto,
  ) {
    return this.reviewsService.findByProduct(idOrSlug, query);
  }

  @Public()
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.reviewsService.findOne(id);
  }

  @Public()
  @Post(':id/vote')
  async vote(@Param('id') id: string, @Body() dto: VoteReviewDto) {
    return this.reviewsService.vote(id, dto);
  }

  @Public()
  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateReviewDto) {
    return this.reviewsService.update(id, dto);
  }

  @Public()
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    return this.reviewsService.remove(id);
  }
}
