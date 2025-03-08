import {Body, Controller, Get, Delete, Post, UseGuards, Param, ParseIntPipe, Put, Query} from '@nestjs/common';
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
    async getUsers(@Param('id') id: number) {
      return await this.userService.getAll(id);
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
    // @ApiParam({name: 'id', required: true, description: 'Record Identifier'})
    // @ApiResponse({status: 500, description: 'Server Error'})
    // @ApiResponse({status: 404, description: 'Record not found'})
    // @ApiResponse({status: 200, description: 'Correct', type: userDto})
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
