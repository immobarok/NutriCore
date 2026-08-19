import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { Public } from '../common/decorators/public.decorator';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Public()
  @Get('overview')
  async getOverview() {
    return this.dashboardService.getOverview();
  }

  @Public()
  @Get('stats')
  async getStats() {
    return this.dashboardService.getOverview();
  }
}
