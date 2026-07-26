import { Controller, Get, Post, Delete, Param, ParseIntPipe, Req, UseGuards, HttpCode, HttpStatus, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { StudyGroupsService } from './study-groups.service';

@ApiTags('StudyGroups')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('study-groups')
export class StudyGroupsController {
  constructor(private readonly studyGroupsService: StudyGroupsService) {}

  @Post('subject/:subjectId/join')
  @ApiOperation({ summary: 'Join the study group for a subject (current semester)' })
  @ApiParam({ name: 'subjectId', type: 'number' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async join(@Param('subjectId', ParseIntPipe) subjectId: number, @Req() req): Promise<void> {
    await this.studyGroupsService.joinGroup(subjectId, req.user.userId);
  }

  @Delete('subject/:subjectId/leave')
  @ApiOperation({ summary: 'Leave the study group for a subject (current semester)' })
  @ApiParam({ name: 'subjectId', type: 'number' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async leave(@Param('subjectId', ParseIntPipe) subjectId: number, @Req() req): Promise<void> {
    await this.studyGroupsService.leaveGroup(subjectId, req.user.userId);
  }

  @Get('subject/:subjectId')
  @ApiOperation({ summary: 'Get study group for a subject (current semester). Returns null if < 2 members.' })
  @ApiParam({ name: 'subjectId', type: 'number' })
  async getGroup(@Param('subjectId', ParseIntPipe) subjectId: number) {
    const group = await this.studyGroupsService.getGroup(subjectId);
    if (!group) throw new NotFoundException('No hay grupo de estudio activo para esta materia.');
    return group;
  }
}
