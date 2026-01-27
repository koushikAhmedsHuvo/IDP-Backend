import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import { Profile, Gender, BloodGroup } from '../../domain/entities/profile.entity';
import { Address } from '../../domain/value-objects/address.vo';
import { EmergencyContact } from '../../domain/value-objects/emergency-contact.vo';
import {
  IProfileRepository,
  PROFILE_REPOSITORY,
} from '../../domain/repositories/profile.repository.interface';
import { ProfileAlreadyExistsException } from '../../domain/exceptions/profile.exceptions';
import { AddressDto, EmergencyContactDto } from '../dtos/create-profile.dto';

export interface CreateProfileRequest {
  userId: string;
  avatar?: string;
  bio?: string;
  dateOfBirth?: string;
  gender?: Gender;
  bloodGroup?: BloodGroup;
  address?: AddressDto;
  emergencyContact?: EmergencyContactDto;
}

@Injectable()
export class CreateProfileUseCase implements IUseCase<CreateProfileRequest, Profile> {
  constructor(
    @Inject(PROFILE_REPOSITORY)
    private readonly profileRepository: IProfileRepository,
  ) {}

  async execute(request: CreateProfileRequest): Promise<Profile> {
    // Check if profile already exists
    const existingProfile = await this.profileRepository.findByUserId(request.userId);
    if (existingProfile) {
      throw new ProfileAlreadyExistsException(request.userId);
    }

    // Create value objects
    const address = request.address
      ? Address.create(request.address)
      : undefined;

    const emergencyContact = request.emergencyContact
      ? EmergencyContact.create(
          request.emergencyContact.name,
          request.emergencyContact.phoneNumber,
          request.emergencyContact.relationship,
        )
      : undefined;

    // Create profile entity
    const profile = Profile.create({
      userId: request.userId,
      avatar: request.avatar,
      bio: request.bio,
      dateOfBirth: request.dateOfBirth ? new Date(request.dateOfBirth) : undefined,
      gender: request.gender,
      bloodGroup: request.bloodGroup,
      address,
      emergencyContact,
    });

    return await this.profileRepository.create(profile);
  }
}
