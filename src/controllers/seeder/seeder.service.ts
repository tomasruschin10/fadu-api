import { Injectable } from '@nestjs/common';
import { Connection } from 'typeorm';
import { InjectConnection } from '@nestjs/typeorm';
import { seedActionTypes } from '../../seeders/action-type.seeder';

@Injectable()
export class SeederService {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  async seedActionTypes() {
    await seedActionTypes(this.connection);
    return { message: 'Action types seeded successfully' };
  }
}