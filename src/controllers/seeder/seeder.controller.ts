import { Controller, Post } from '@nestjs/common';
import { SeederService } from './seeder.service';

@Controller('seeder')
export class SeederController {
  constructor(private readonly seederService: SeederService) {}

  @Post('action-types')
  async seedActionTypes() {
    return this.seederService.seedActionTypes();
  }
}