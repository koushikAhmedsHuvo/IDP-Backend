import { Profile } from '../../domain/entities/profile.entity';
import { ProfileResponseDto } from '../dtos/profile-response.dto';

export class ProfileMapper {
  static toResponseDto(profile: Profile): ProfileResponseDto {
    return {
      id: profile.id,
      userId: profile.userId,
      avatar: profile.avatar,
      bio: profile.bio,
      dateOfBirth: profile.dateOfBirth?.toISOString(),
      age: profile.age,
      gender: profile.gender,
      bloodGroup: profile.bloodGroup,
      address: profile.address
        ? {
            street: profile.address.street,
            city: profile.address.city,
            state: profile.address.state,
            country: profile.address.country,
            zipCode: profile.address.zipCode,
          }
        : undefined,
      emergencyContact: profile.emergencyContact
        ? {
            name: profile.emergencyContact.name,
            phoneNumber: profile.emergencyContact.phoneNumber.value,
            relationship: profile.emergencyContact.relationship,
          }
        : undefined,
      createdAt: profile.createdAt.toISOString(),
      updatedAt: profile.updatedAt.toISOString(),
    };
  }
}
