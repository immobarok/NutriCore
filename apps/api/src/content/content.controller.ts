import { Controller, Get } from '@nestjs/common';
import { ContentService } from './content.service';
import { Public } from '../common/decorators/public.decorator';

@Controller('content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Public()
  @Get('blocks')
  async getBlocksSummary() {
    return this.contentService.getBlocksSummary();
  }
}
