import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/controllers/auth/jwt-auth.guard';
import { AdminGuard } from 'src/controllers/auth/admin.guard';
import { AutomatedCampaignsService } from './automated-campaigns.service';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';

@UseGuards(JwtAuthGuard, AdminGuard)
@Controller('automated-campaigns')
export class AutomatedCampaignsController {
  constructor(private readonly service: AutomatedCampaignsService) {}

  @Get()
  findAll() { return this.service.findAll(); }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.service.findOne(+id); }

  @Post()
  create(@Body() dto: CreateCampaignDto) { return this.service.create(dto); }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateCampaignDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) { return this.service.remove(+id); }

  @Post(':id/preview')
  preview(@Param('id') id: string) { return this.service.preview(+id); }

  @Post(':id/trigger')
  trigger(@Param('id') id: string) { return this.service.trigger(+id); }
}
