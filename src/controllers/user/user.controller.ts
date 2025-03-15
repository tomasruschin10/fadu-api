import { Body, Controller, Get, Delete, Post, UseGuards, Param, ParseIntPipe, Put, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { ApiTags, ApiParam, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { userDto } from './dto/UserDto.dto';

@ApiTags('User')
@Controller('user')
export class UserController {
    constructor(private userService: UserService) {}

    // @UseGuards(JwtAuthGuard)
    @Get('all/:id?')
    @ApiParam({name: 'id', required: true, description: 'Role identifier (optional)'})
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 200, description: 'Correct', type: userDto})
    async getUsers(
      @Param('id') id: number,

      @Query('search') search: string = '',
      @Query('page') page: string = "1",
      @Query('per_page') per_page: string = "10",
    ) {
      return await this.userService.getAll(id, page, per_page, search)
    }

    @Get('search')
    async search( 
      @Query('search') search: string = '',

      @Query('page') page: string = "1",
      @Query('per_page') per_page: string = "10",
    ) {
      return await this.userService.search(search, page, per_page);
    }

    // @UseGuards(JwtAuthGuard)
    @Get(':id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct', type: userDto})
    async findUser(@Param('id', ParseIntPipe) id: number) {
      return await this.userService.findById(id);
    }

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

    // @UseGuards(JwtAuthGuard)
    @Delete(':id')
    @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    @ApiResponse({status: 500, description: 'Server Error'})
    @ApiResponse({status: 404, description: 'Record not found'})
    @ApiResponse({status: 200, description: 'Correct'})
    async deleteUser(@Param('id', ParseIntPipe) id: number) {
      return await this.userService.deleteUser(id);
    }

}
