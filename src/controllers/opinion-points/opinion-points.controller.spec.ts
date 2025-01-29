import { Test, TestingModule } from '@nestjs/testing';
import { OpinionPointsController } from './opinion-points.controller';

describe('OpinionPointsController', () => {
  let controller: OpinionPointsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OpinionPointsController],
    }).compile();

    controller = module.get<OpinionPointsController>(OpinionPointsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
