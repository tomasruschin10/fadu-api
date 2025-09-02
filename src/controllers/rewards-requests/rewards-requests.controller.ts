import { Body, Controller, Post, UseGuards, Request, Put, Param, Delete, Get, Query, Req } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { createDto, rewardRequestCreateDto, rewardRequestUpdateDto } from './dto/createRewardRequest.dto';
import { RewardsRequestsService } from './rewards-requests.service';
import { RewardRequestResponseDto } from './dto/reward-request-response.dto';
import { plainToClass } from 'class-transformer';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';

@ApiTags('Rewards Requests')
@UseGuards(JwtAuthGuard)
@Controller('rewards-requests')
export class RewardsRequestsController {

    constructor(private rewardsRequestsService: RewardsRequestsService) {}

    @Get('')
    @ApiResponse({ status: 200, description: 'Correct', type: PaginationResponseDto })
    async getAll(
      @Req() req,
      @Query('status') status?: string,
      @Query('page') page: string = "1",
      @Query('per_page') per_page: string = "10",
      @Query('startDate') startDate?: string,
      @Query('endDate') endDate?: string
    ) {
      const faculty_id = req['facultyId'];
      return await this.rewardsRequestsService.findAll( page, per_page, status, faculty_id, startDate, endDate );
    }

    @Get('export')
    @ApiResponse({ status: 200, description: 'Correct', type: RewardRequestResponseDto, isArray: true })
    async getAllForExport(
      @Query('status') status?: string,
      @Query('startDate') startDate?: string,
      @Query('endDate') endDate?: string
    ) {
      return await this.rewardsRequestsService.findAllForExport(status, startDate, endDate);
    }

    @Get(':id')
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: RewardRequestResponseDto})
    async get( @Param('id') id: string ) {
      const rewardRequest = await this.rewardsRequestsService.findOne(parseInt(id))
      return plainToClass(RewardRequestResponseDto, rewardRequest, { excludeExtraneousValues: true });
    }

    @Get('by-user/:id')
    @ApiResponse({ status: 200, description: 'Correct', type: RewardRequestResponseDto, isArray: true })
    async getByUser(
      @Param('id') id: string,
      @Query('status') status?: string,
      @Query('page') page: string = "1",
      @Query('per_page') per_page: string = "10"
    ) {
      return await this.rewardsRequestsService.findByUser(page, per_page, parseInt(id), status)
    }

    @Post('create')
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: RewardRequestResponseDto})
    async create( @Body() req: rewardRequestCreateDto, @Request() request: any ) {

      const data: createDto = {
        reward_id: req.reward_id,
        user_id: request.user.userId
      }

      const rewardRequest = await this.rewardsRequestsService.create(data)
      return plainToClass(RewardRequestResponseDto, rewardRequest, { excludeExtraneousValues: true });
    }

    @Put('update-status/:id')
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct'})
    async update_status( @Body() req: rewardRequestUpdateDto, @Param('id') id: number ) {
      return await this.rewardsRequestsService.updateStatus(id, req)
    }

    @Delete('delete/:id')
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct'})
    async delete( @Param('id') id: number ) {
      return await this.rewardsRequestsService.delete(id)
    }
}
