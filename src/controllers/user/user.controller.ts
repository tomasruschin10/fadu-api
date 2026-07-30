import { Body, Controller, Get, Delete, Post, UseGuards, Param, ParseIntPipe, Put, Query, Req, ForbiddenException } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiTags, ApiParam, ApiResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { userDto } from './dto/UserDto.dto';
import { PaginationResponseDto } from 'src/modules/shared/dto/response-pagination.dto';

@ApiTags('User')
@Controller('user')
export class UserController {
    constructor(private userService: UserService) {}

    @UseGuards(JwtAuthGuard)
    @Get('all/:id?')
    @ApiParam({name: 'id', required: true, description: 'Role identifier (optional)'})
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 200, description: 'Correct', type: userDto})
    async getUsers(
      @Req() req,
      @Param('id') id: number,
      @Query('search') search: string = '',
      @Query('page') page: string = "1",
      @Query('per_page') per_page: string = "10",
      @Query('faculty_id') faculty_id?: string,
      @Query('startDate') startDate?: string,
      @Query('endDate') endDate?: string,
    ) {
      const facultyIdNum = faculty_id ? parseInt(faculty_id, 10) : req['facultyId'] || null;
      return await this.userService.getAll(id, page, per_page, search, facultyIdNum, startDate, endDate);
    }

    @UseGuards(JwtAuthGuard)
    @Get('export/:id?')
    @ApiParam({name: 'id', required: true, description: 'Role identifier (optional)'})
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 200, description: 'Correct', type: userDto})
    async getUsersForExport(
      @Req() req,
      @Param('id') id: number,
      @Query('search') search: string = '',
      @Query('startDate') startDate?: string,
      @Query('endDate') endDate?: string,
    ) {
      const faculty_id = req['facultyId'];
      return await this.userService.getAllForExport(id, search, faculty_id || null, startDate, endDate);
    }

    @UseGuards(JwtAuthGuard)
    @Get('search')
    async search(
      @Query('search') search: string = '',
      @Query('page') page: string = "1",
      @Query('per_page') per_page: string = "10",
    ) {
      return await this.userService.search(search, page, per_page);
    }

    @UseGuards(JwtAuthGuard)
    @Get('ranking/points')
    @ApiOperation({ summary: 'Get users ranked by points' })
    @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number' })
    @ApiQuery({ name: 'per_page', required: false, type: Number, description: 'Items per page' })
    @ApiQuery({
      name: 'orderBy',
      required: false,
      enum: ['referralCount', 'opinionCount', 'rewardRequestsCount', 'actionPoints', 'totalPoints'],
      description: 'Field to order by'
    })
    @ApiResponse({ status: 200, description: 'Successful', type: PaginationResponseDto })
    @ApiResponse({ status: 500, description: 'Server Error' })
    async getUsersRanking(
      @Query('page') page: string = '1',
      @Query('per_page') per_page: string = '10',
      @Query('startDate') startDate?: string,
      @Query('endDate') endDate?: string,
      @Query('order') order: 'DESC' | 'ASC' = 'DESC',
      @Query('orderBy') orderBy: 'referralCount' | 'opinionCount' | 'rewardRequestsCount' | 'actionPoints' | 'totalPoints' = 'totalPoints'
    ) {
      return await this.userService.getUsersByPoints(+page, +per_page, orderBy, order, startDate, endDate);
    }

    @UseGuards(JwtAuthGuard)
    @Get('ranking/points/export')
    @ApiOperation({ summary: 'Get users ranked by points' })
    @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number' })
    @ApiQuery({ name: 'per_page', required: false, type: Number, description: 'Items per page' })
    @ApiQuery({
      name: 'orderBy',
      required: false,
      enum: ['referralCount', 'opinionCount', 'rewardRequestsCount', 'actionPoints', 'totalPoints'],
      description: 'Field to order by'
    })
    @ApiResponse({ status: 200, description: 'Successful', type: userDto, isArray: true })
    @ApiResponse({ status: 500, description: 'Server Error' })
    async getUsersRankingForExport(
      @Query('startDate') startDate?: string,
      @Query('endDate') endDate?: string,
      @Query('order') order: 'DESC' | 'ASC' = 'DESC',
      @Query('orderBy') orderBy: 'referralCount' | 'opinionCount' | 'rewardRequestsCount' | 'actionPoints' | 'totalPoints' = 'totalPoints'
    ) {
      return await this.userService.getUsersByPointsForExport(order, orderBy, startDate, endDate);
    }

    @UseGuards(JwtAuthGuard)
    @Get('token/:id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: userDto})
    async getReferralToken(@Param('id', ParseIntPipe) id: number) {
      const token = await this.userService.getUserReferralToken(id);
      return { token }
    }

    @Post('register-referral')
    async registerReferral(
      @Query('token') token: string,
      @Query('phoneId') phoneId: string
    ) {
      const response = await this.userService.saveReferral(token, phoneId);
      return { message: response }
    }

    @UseGuards(JwtAuthGuard)
    @Get('profile')
    async getProfile(@Req() req) {
      return this.userService.findById(req.user.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Get('blocks')
    async getBlockedUsers(@Req() req) {
      return this.userService.getBlockedUsers(req.user.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Post(':id/block')
    async blockUser(@Req() req, @Param('id', ParseIntPipe) id: number) {
      return this.userService.blockUser(req.user.userId, id);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id/block')
    async unblockUser(@Req() req, @Param('id', ParseIntPipe) id: number) {
      return this.userService.unblockUser(req.user.userId, id);
    }

    @UseGuards(JwtAuthGuard)
    @Get('companions-summary')
    async getCompanionsSummary(@Req() req) {
      return this.userService.getCompanionsSummary(req.user.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Get(':id/profile-stats')
    @ApiParam({ name: 'id', required: true, description: 'User id' })
    @ApiResponse({ status: 200, description: 'Profile stats' })
    async getProfileStats(@Param('id', ParseIntPipe) id: number) {
      return this.userService.getProfileStats(id);
    }

    @UseGuards(JwtAuthGuard)
    @Get(':id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: userDto})
    async findUser(@Param('id', ParseIntPipe) id: number) {
      return await this.userService.findById(id);
    }

    @UseGuards(JwtAuthGuard)
    @Get('companions/:subjectId')
    async getCompanions(
      @Req() req,
      @Param('subjectId', ParseIntPipe) subjectId: number,
    ) {
      return this.userService.getCompanions(req.user.userId, subjectId);
    }

    @UseGuards(JwtAuthGuard)
    @Put('profile')
    async updateProfile(
      @Req() req,
      @Body() body: {
        birthdate?: string;
        instagram?: string;
        web?: string;
        linkedin?: string;
        behance?: string;
        is_visible?: boolean;
      },
    ) {
      return this.userService.updateProfile(req.user.userId, body);
    }

    @UseGuards(JwtAuthGuard)
    @Delete('device-token')
    async removeDeviceToken(@Req() req) {
      await this.userService.clearDeviceToken(req.user.userId);
      return { message: 'Device token removed' };
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct'})
    async deleteUser(@Param('id', ParseIntPipe) id: number, @Req() req) {
      if (req.user.userId !== id) {
        throw new ForbiddenException('Solo podés eliminar tu propia cuenta');
      }
      return await this.userService.deleteUser(id);
    }
}
