import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiResponse } from '@nestjs/swagger';
import { StatisticsService } from './statistics.service';

@ApiTags('Statistics')
@Controller('statistics')
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Get('dashboard')
  @ApiResponse({ status: 200, description: 'Dashboard statistics' })
  @ApiResponse({ status: 500, description: 'Server Error' })
  async getDashboardStats() {
    const stats = await this.statisticsService.getDashboardStats();
    return {
      success: true,
      data: {
        newOpinions: `+${stats.newOpinions} opiniones nuevas (en todas las facs)`,
        activeDiscounts: `${stats.activeDiscounts} descuentos activos`,
        newJobOffers: `${stats.newJobOffers} oferta${stats.newJobOffers !== 1 ? 's' : ''} laboral${stats.newJobOffers !== 1 ? 'es' : ''} nueva${stats.newJobOffers !== 1 ? 's' : ''}`,
        newUsers: `${stats.newUsers} nuevos usuarios`,
      },
      raw: stats,
      timestamp: stats.timestamp,
    };
  }

  @Get('dashboard/faculty/:facultyId')
  @ApiResponse({ status: 200, description: 'Faculty statistics' })
  @ApiResponse({ status: 500, description: 'Server Error' })
  async getDashboardStatsByFaculty(
    @Param('facultyId', ParseIntPipe) facultyId: number,
  ) {
    return await this.statisticsService.getDashboardStatsByFaculty(facultyId);
  }
}
