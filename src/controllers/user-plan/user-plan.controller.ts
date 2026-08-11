import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UserPlanService } from './user-plan.service';

@ApiTags('UserPlan')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('user-plan')
export class UserPlanController {
  constructor(private readonly userPlanService: UserPlanService) {}

  /** Lista todos los planes guardados del usuario autenticado */
  @Get()
  @ApiOperation({ summary: 'Get all saved plans for the authenticated user' })
  async findAll(@Req() req) {
    return this.userPlanService.findAll(req.user.userId);
  }

  /** Trae un plan por id (solo si pertenece al usuario) */
  @Get(':id')
  @ApiOperation({ summary: 'Get one saved plan by id' })
  @ApiResponse({ status: 404, description: 'Plan not found' })
  async findOne(@Param('id', ParseIntPipe) id: number, @Req() req) {
    return this.userPlanService.findOne(id, req.user.userId);
  }

  /** Guarda un nuevo plan */
  @Post()
  @ApiOperation({ summary: 'Save a new plan' })
  async create(
    @Req() req,
    @Body() body: {
      career_id: number;
      name?: string;
      target_years: number;
      approved_subject_ids: number[];
      plan_snapshot: object;
    },
  ) {
    return this.userPlanService.create(req.user.userId, body);
  }

  /** Actualiza nombre u otros campos del plan */
  @Put(':id')
  @ApiOperation({ summary: 'Update a saved plan' })
  @ApiResponse({ status: 404, description: 'Plan not found' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Req() req,
    @Body() body: {
      name?: string;
      target_years?: number;
      approved_subject_ids?: number[];
      plan_snapshot?: object;
    },
  ) {
    return this.userPlanService.update(id, req.user.userId, body);
  }

  /** Elimina un plan */
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a saved plan' })
  @ApiResponse({ status: 404, description: 'Plan not found' })
  async delete(@Param('id', ParseIntPipe) id: number, @Req() req) {
    await this.userPlanService.delete(id, req.user.userId);
    return { statusCode: 200, message: 'removed' };
  }
}
