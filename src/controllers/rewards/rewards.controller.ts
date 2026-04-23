import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, Req, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import { ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { rewardCreateDto } from './dto/create-reward.dto';
import { RewardsService } from './rewards.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RewardResponseDto } from './dto/reward-response.dto';
import { plainToClass } from 'class-transformer';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';

@ApiTags('Rewards')
@UseGuards(JwtAuthGuard)
@Controller('rewards')
export class RewardsController {

    constructor(private rewardsService: RewardsService) {}

    @Get('')
    @ApiResponse({status: 200, description: 'Correct', type: PaginationResponseDto})
    async getAll(
      @Query('page') page: string = "1",
      @Query('per_page') per_page: string = "10",

      @Query('orderBy') order_by: string = 'id',
      @Query('orderDirection') order_direction: 'ASC' | 'DESC' = 'ASC',

      @Query('search') search: string = '',

      @Req() req
    ) {
      const faculty_id = req['facultyId'];
      const rewards = await this.rewardsService.getAll(
        page,
        per_page,
        order_by,
        order_direction,
        search,
        faculty_id || null
      )

      return rewards;
    }

    @Get(':id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: rewardCreateDto})
    async get( @Param('id', ParseIntPipe) id: number ) {
      const reward =  await this.rewardsService.getById(id)
      return plainToClass(RewardResponseDto, reward, { excludeExtraneousValues: true });
    }

    @Get('next-reward/:id')
    @ApiParam({name: 'id', required: true, description: 'User Id'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: rewardCreateDto})
    async getNextReward( @Param('id', ParseIntPipe) id: number ) {
      const reward = await this.rewardsService.getNextReward(id)
      return plainToClass(RewardResponseDto, reward, { excludeExtraneousValues: true });
    }

    @UseGuards(AdminGuard)
    @Post('create')
    @ApiResponse ({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: rewardCreateDto})
    async create( @Body() req: rewardCreateDto ) {
      const reward = await this.rewardsService.create(req)
      return plainToClass(RewardResponseDto, reward, { excludeExtraneousValues: true });
    }

    @UseGuards(AdminGuard)
    @Put('update/:id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: rewardCreateDto})
    async update( @Body() req: any, @Param('id', ParseIntPipe) id: number ) {
      const reward = await this.rewardsService.update(id, req)
      return plainToClass(RewardResponseDto, reward, { excludeExtraneousValues: true });
    }

    @UseGuards(AdminGuard)
    @Delete('delete/:id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', })
    async delete( @Param('id', ParseIntPipe) id: number ) {
      const reward = await this.rewardsService.delete(id)
      return plainToClass(RewardResponseDto, reward, { excludeExtraneousValues: true });
    }
}
