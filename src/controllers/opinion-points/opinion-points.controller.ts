import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OpinionResponseDto } from './dto/opinionResponse.dto';
import { OpinionPointsService } from './opinion-points.service';

@ApiTags('Puntos de opiniones')
@UseGuards(JwtAuthGuard)
@Controller('opinion-points')
export class OpinionPointsController {

    constructor(private opinionPointsService: OpinionPointsService) {}

    @Get(':id')
    @ApiResponse({ status: 200, description: 'Correct', type: OpinionResponseDto })
    async getAll(@Param('id') id: string) {
      const points = await this.opinionPointsService.getPoints(+id);
      return {total: points}
    }

}
