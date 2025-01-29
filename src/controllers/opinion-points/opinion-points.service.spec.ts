import { Test, TestingModule } from '@nestjs/testing';
import { OpinionPointsService } from './opinion-points.service';

describe('OpinionPointsService', () => {
  let service: OpinionPointsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OpinionPointsService],
    }).compile();

    service = module.get<OpinionPointsService>(OpinionPointsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
