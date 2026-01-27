import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import { Profile } from '../../domain/entities/profile.entity';
import {
  IProfileRepository,
  PROFILE_REPOSITORY,
} from '../../domain/repositories/profile.repository.interface';
import { ProfileNotFoundException } from '../../domain/exceptions/profile.exceptions';

export interface GetProfileByIdRequest {
  profileId: string;
}

@Injectable()
export class GetProfileByIdUseCase implements IUseCase<GetProfileByIdRequest, Profile> {
  constructor(
    @Inject(PROFILE_REPOSITORY)
    private readonly profileRepository: IProfileRepository,
  ) {}

  async execute(request: GetProfileByIdRequest): Promise<Profile> {
    const profile = await this.profileRepository.findById(request.profileId);
    
    if (!profile) {
      throw new ProfileNotFoundException(request.profileId);
    }

    return profile;
  }
}
