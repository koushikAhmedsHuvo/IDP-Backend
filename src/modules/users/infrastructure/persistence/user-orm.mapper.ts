import { User, UserRole } from '../../domain/entities/user.entity';
import { DoctorProfile } from '../../domain/entities/doctor-profile.entity';
import { Email } from 'src/shared/domain/value-objects/email.vo';
import { Phone } from 'src/shared/domain/value-objects/phone.vo';
import { UserOrmEntity, DoctorProfileOrmEntity, WardboyProfileOrmEntity } from './user-orm.entity';
import { WardboyProfile } from '../../domain/entities/wardboy-profile.entity';
import { Decimal } from '@prisma/client/runtime/library';

export class UserOrmMapper {
  static toDomain(ormEntity: UserOrmEntity): User {
    return User.create(
      {
        email: Email.create(ormEntity.email),
        phoneNumber: Phone.create(ormEntity.phoneNumber),
        password: ormEntity.password,
        role: ormEntity.role as unknown as UserRole,
        firstName: ormEntity.firstName || '',
        lastName: ormEntity.lastName || '',
        isActive: ormEntity.isActive,
        lastLoginAt: ormEntity.lastLoginAt || undefined,
        createdAt: ormEntity.createdAt,
        updatedAt: ormEntity.updatedAt,
        deletedAt: ormEntity.deletedAt || undefined,
        createdBy: ormEntity.createdBy || undefined,
      },
      ormEntity.id,
    );
  }

  static toOrm(entity: User): Omit<UserOrmEntity, 'createdAt' | 'updatedAt'> {
    return {
      id: entity.id,
      email: entity.email.value,
      phoneNumber: entity.phoneNumber.value,
      password: entity.password,
      role: entity.role,
      firstName: entity.firstName || null,
      lastName: entity.lastName || null,
      isActive: entity.isActive,
      lastLoginAt: entity.lastLoginAt || null,
      deletedAt: entity.deletedAt || null,
      createdBy: entity.createdBy || null,
    };
  }

  static doctorProfileToDomain(ormEntity: DoctorProfileOrmEntity): DoctorProfile {
    return DoctorProfile.create(
      {
        userId: ormEntity.userId,
        licenseNumber: ormEntity.licenseNumber,
        specialization: ormEntity.specialization,
        qualifications: ormEntity.qualifications,
        experienceYears: ormEntity.experienceYears,
        consultationFee: Number(ormEntity.consultationFee),
        createdAt: ormEntity.createdAt,
        updatedAt: ormEntity.updatedAt,
      },
      ormEntity.id,
    );
  }

  static doctorProfileToOrm(entity: DoctorProfile): Omit<DoctorProfileOrmEntity, 'createdAt' | 'updatedAt'> {
    return {
      id: entity.id,
      userId: entity.userId,
      licenseNumber: entity.licenseNumber,
      specialization: entity.specialization,
      qualifications: entity.qualifications,
      experienceYears: entity.experienceYears,
      consultationFee: new Decimal(entity.consultationFee),
    };
  }

  static wardboyProfileToDomain(ormEntity: WardboyProfileOrmEntity): WardboyProfile {
    return WardboyProfile.create(
      {
        userId: ormEntity.userId,
        assignedWard: ormEntity.assignedWard || undefined,
        duties: ormEntity.duties,
        createdAt: ormEntity.createdAt,
        updatedAt: ormEntity.updatedAt,
      },
      ormEntity.id,
    );
  }

  static wardboyProfileToOrm(entity: WardboyProfile): Omit<WardboyProfileOrmEntity, 'createdAt' | 'updatedAt'> {
    return {
      id: entity.id,
      userId: entity.userId,
      assignedWard: entity.assignedWard || null,
      duties: entity.duties || [],
    };
  }
}
