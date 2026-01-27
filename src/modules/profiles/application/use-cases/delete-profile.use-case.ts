import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import {
  IProfileRepository,
  PROFILE_REPOSITORY,
} from '../../domain/repositories/profile.repository.interface';
import { 
  ProfileNotFoundException, 
  ProfileAccessDeniedException 
} from '../../domain/exceptions/profile.exceptions';

export interface DeleteProfileRequest {
  profileId: string;
  requesterId: string;
}

@Injectable()
export class DeleteProfileUseCase implements IUseCase<DeleteProfileRequest, void> {
  constructor(
    @Inject(PROFILE_REPOSITORY)
    private readonly profileRepository: IProfileRepository,
  ) {}

  async execute(request: DeleteProfileRequest): Promise<void> {
    const profile = await this.profileRepository.findById(request.profileId);
    
    if (!profile) {
      throw new ProfileNotFoundException(request.profileId);
    }

    // Check if requester owns the profile
    if (profile.userId !== request.requesterId) {
      throw new ProfileAccessDeniedException();
    }

    await this.profileRepository.delete(request.profileId);
  }
}
