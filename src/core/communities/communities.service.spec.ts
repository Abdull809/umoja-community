import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CommunitiesService],
    }).compile();

    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a new community', () => {
    const community = service.create({
      name: 'Garissa Developers',
      description: 'A community for developers',
      type: 'Technology',
    });

    expect(community.id).toBeDefined();
    expect(community.name).toBe('Garissa Developers');
    expect(community.type).toBe('Technology');
    expect(community.createdAt).toBeInstanceOf(Date);
  });

  it('should return all communities', () => {
    service.create({
      name: 'Garissa Developers',
      description: 'Developers community',
      type: 'Technology',
    });

    expect(service.findAll()).toHaveLength(1);
  });

  it('should search communities by name', () => {
    service.create({
      name: 'Garissa Developers',
      description: 'Developers community',
      type: 'Technology',
    });

    service.create({
      name: 'Sports Club',
      description: 'Sports community',
      type: 'Sports',
    });

    expect(service.findAll('garissa')).toHaveLength(1);
  });

  it('should find a community by ID', () => {
    const created = service.create({
      name: 'Garissa Developers',
      description: 'Developers community',
      type: 'Technology',
    });

    expect(service.findOne(created.id)).toEqual(created);
  });

  it('should throw NotFoundException for an invalid ID', () => {
    expect(() => service.findOne('invalid-id')).toThrow(
      NotFoundException,
    );
  });
});