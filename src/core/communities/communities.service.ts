
import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  // Get all communities or search by name
  findAll(search?: string): Community[] {
    if (search) {
      return this.communities.filter((community) =>
        community.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    return this.communities;
  }

  // Get one community by ID
  findOne(id: string): Community {
    const community = this.communities.find(
      (community) => community.id === id,
    );

    if (!community) {
      throw new NotFoundException(`Community with ID ${id} not found`);
    }

    return community;
  }

  // Create a new community
  create(data: Omit<Community, 'id' | 'createdAt'>): Community {
    const newCommunity: Community = {
      id: crypto.randomUUID(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };

    this.communities.push(newCommunity);

    return newCommunity;
  }
}
