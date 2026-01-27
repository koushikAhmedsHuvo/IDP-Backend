import { Profile as PrismaProfile } from '@prisma/client';
import { Profile, Gender, BloodGroup } from '../../domain/entities/profile.entity';
import { Address } from '../../domain/value-objects/address.vo';
import { EmergencyContact } from '../../domain/value-objects/emergency-contact.vo';

export class ProfileOrmMapper {
  static toDomain(ormProfile: PrismaProfile): Profile {
    const address = ormProfile.address
      ? Address.create(ormProfile.address as any)
      : undefined;

    const emergencyContact = ormProfile.emergencyContact
      ? EmergencyContact.create(
          (ormProfile.emergencyContact as any).name,
          (ormProfile.emergencyContact as any).phoneNumber,
          (ormProfile.emergencyContact as any).relationship,
        )
      : undefined;

    return Profile.create(
      {
        userId: ormProfile.userId,
        avatar: ormProfile.avatar || undefined,
        bio: ormProfile.bio || undefined,
        dateOfBirth: ormProfile.dateOfBirth || undefined,
        gender: ormProfile.gender as Gender || undefined,
        bloodGroup: ormProfile.bloodGroup as BloodGroup || undefined,
        address,
        emergencyContact,
        createdAt: ormProfile.createdAt,
        updatedAt: ormProfile.updatedAt,
      },
      ormProfile.id,
    );
  }

  static toOrm(profile: Profile): any {
    return {
      id: profile.id,
      userId: profile.userId,
      avatar: profile.avatar || null,
      bio: profile.bio || null,
      dateOfBirth: profile.dateOfBirth || null,
      gender: profile.gender || null,
      bloodGroup: profile.bloodGroup || null,
      address: profile.address ? profile.address.toJSON() : null,
      emergencyContact: profile.emergencyContact ? profile.emergencyContact.toJSON() : null,
    };
  }
}
