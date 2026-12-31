import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [CommunitiesService],
    }).compile();

    controller = module.get<CommunitiesController>(
      CommunitiesController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all communities', () => {
    controller.create({
      name: 'Garissa Developers',
      description: 'Developers community',
      type: 'Technology',
    });

    expect(controller.findAll()).toHaveLength(1);
  });

  it('should search communities by name', () => {
    controller.create({
      name: 'Garissa Developers',
      description: 'Developers community',
      type: 'Technology',
    });

    expect(controller.findAll('Garissa')).toHaveLength(1);
    expect(controller.findAll('Unknown')).toHaveLength(0);
  });

  it('should return a community by ID', () => {
    const created = controller.create({
      name: 'Garissa Developers',
      description: 'Developers community',
      type: 'Technology',
    });

    expect(controller.findOne(created.id)).toEqual(created);
  });
});