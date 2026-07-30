import { Controller, Get, Post, Delete, Param, ParseIntPipe, Req, UseGuards, HttpCode, HttpStatus, NotFoundException, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { StudyGroupsService } from './study-groups.service';

class PostMessageDto {
  @IsString()
  @MinLength(1)
  @MaxLength(2000)
  body: string;
}

class ReportMessageDto {
  @IsString()
  @MinLength(1)
  reason: string;
}

@ApiTags('StudyGroups')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('study-groups')
export class StudyGroupsController {
  constructor(private readonly studyGroupsService: StudyGroupsService) {}

  @Get('my-groups')
  @ApiOperation({ summary: 'Get study groups the user belongs to this semester with 2+ members.' })
  async getMyGroups(@Req() req) {
    return this.studyGroupsService.getMyGroups(req.user.userId);
  }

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

  @Post(':groupId/messages')
  @ApiOperation({ summary: 'Post a message to a study group chat (members only).' })
  @ApiParam({ name: 'groupId', type: 'number' })
  async postMessage(
    @Param('groupId', ParseIntPipe) groupId: number,
    @Body() dto: PostMessageDto,
    @Req() req,
  ) {
    return this.studyGroupsService.postMessage(groupId, req.user.userId, dto.body.trim());
  }

  @Get(':groupId/messages')
  @ApiOperation({ summary: 'Poll messages. Pass ?after_id=<last_id> for incremental updates. Returns last 50 on first load.' })
  @ApiParam({ name: 'groupId', type: 'number' })
  async getMessages(
    @Param('groupId', ParseIntPipe) groupId: number,
    @Query('after_id') afterId: string | undefined,
    @Req() req,
  ) {
    const afterIdNum = afterId != null ? parseInt(afterId, 10) : undefined;
    return this.studyGroupsService.getMessages(groupId, req.user.userId, afterIdNum);
  }

  @Post(':groupId/messages/:messageId/report')
  @ApiOperation({ summary: 'Report a message. Auto-hides at 3 reports. Valid reasons: spam, offensive, false_info, copyright, other.' })
  @ApiParam({ name: 'groupId', type: 'number' })
  @ApiParam({ name: 'messageId', type: 'number' })
  @HttpCode(HttpStatus.CREATED)
  async reportMessage(
    @Param('groupId', ParseIntPipe) groupId: number,
    @Param('messageId', ParseIntPipe) messageId: number,
    @Body() dto: ReportMessageDto,
    @Req() req,
  ) {
    return this.studyGroupsService.reportMessage(groupId, messageId, req.user.userId, dto.reason);
  }
}
