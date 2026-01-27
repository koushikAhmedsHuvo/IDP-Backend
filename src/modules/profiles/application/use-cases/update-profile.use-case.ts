import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import { Profile, Gender, BloodGroup } from '../../domain/entities/profile.entity';
import { Address } from '../../domain/value-objects/address.vo';
import { EmergencyContact } from '../../domain/value-objects/emergency-contact.vo';
import {
  IProfileRepository,
  PROFILE_REPOSITORY,
} from '../../domain/repositories/profile.repository.interface';
import { 
  ProfileNotFoundException, 
  ProfileAccessDeniedException 
} from '../../domain/exceptions/profile.exceptions';
import { AddressDto, EmergencyContactDto } from '../dtos/create-profile.dto';

export interface UpdateProfileRequest {
  profileId: string;
  requesterId: string;
  avatar?: string;
  bio?: string;
  dateOfBirth?: string;
  gender?: Gender;
  bloodGroup?: BloodGroup;
  address?: AddressDto;
  emergencyContact?: EmergencyContactDto;
}

@Injectable()
export class UpdateProfileUseCase implements IUseCase<UpdateProfileRequest, Profile> {
  constructor(
    @Inject(PROFILE_REPOSITORY)
    private readonly profileRepository: IProfileRepository,
  ) {}

  async execute(request: UpdateProfileRequest): Promise<Profile> {
    const profile = await this.profileRepository.findById(request.profileId);
    
    if (!profile) {
      throw new ProfileNotFoundException(request.profileId);
    }

    // Check if requester owns the profile
    if (profile.userId !== request.requesterId) {
      throw new ProfileAccessDeniedException();
    }

    // Update value objects if provided
    const address = request.address
      ? Address.create(request.address)
      : profile.address;

    const emergencyContact = request.emergencyContact
      ? EmergencyContact.create(
          request.emergencyContact.name,
          request.emergencyContact.phoneNumber,
          request.emergencyContact.relationship,
        )
      : profile.emergencyContact;

    // Update profile
    profile.update({
      avatar: request.avatar,
      bio: request.bio,
      dateOfBirth: request.dateOfBirth ? new Date(request.dateOfBirth) : profile.dateOfBirth,
      gender: request.gender,
      bloodGroup: request.bloodGroup,
      address,
      emergencyContact,
    });

    return await this.profileRepository.update(profile);
  }
}
