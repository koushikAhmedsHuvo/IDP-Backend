import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import { Profile } from '../../domain/entities/profile.entity';
import {
  IProfileRepository,
  PROFILE_REPOSITORY,
} from '../../domain/repositories/profile.repository.interface';
import { ProfileNotFoundException } from '../../domain/exceptions/profile.exceptions';

export interface GetProfileByUserIdRequest {
  userId: string;
}

@Injectable()
export class GetProfileByUserIdUseCase implements IUseCase<GetProfileByUserIdRequest, Profile> {
  constructor(
    @Inject(PROFILE_REPOSITORY)
    private readonly profileRepository: IProfileRepository,
  ) {}

  async execute(request: GetProfileByUserIdRequest): Promise<Profile> {
    const profile = await this.profileRepository.findByUserId(request.userId);
    
    if (!profile) {
      throw new ProfileNotFoundException(`user ID: ${request.userId}`);
    }

    return profile;
  }
}
