import { Injectable } from '@nestjs/common';
import { DoctorProfile } from '../../domain/entities/doctor-profile.entity';
import { IDoctorProfileRepository } from '../../domain/repositories/doctor-profile.repository.interface';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { UserOrmMapper } from './user-orm.mapper';

@Injectable()
export class DoctorProfileRepository implements IDoctorProfileRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(profile: DoctorProfile): Promise<DoctorProfile> {
    const ormEntity = UserOrmMapper.doctorProfileToOrm(profile);

    const created = await this.prisma.doctorProfile.create({
      data: ormEntity,
    });

    return UserOrmMapper.doctorProfileToDomain(created);
  }

  async findById(id: string): Promise<DoctorProfile | null> {
    const profile = await this.prisma.doctorProfile.findUnique({
      where: { id },
    });

    if (!profile) return null;
    return UserOrmMapper.doctorProfileToDomain(profile);
  }

  async findByUserId(userId: string): Promise<DoctorProfile | null> {
    const profile = await this.prisma.doctorProfile.findUnique({
      where: { userId },
    });

    if (!profile) return null;
    return UserOrmMapper.doctorProfileToDomain(profile);
  }

  async findByLicenseNumber(licenseNumber: string): Promise<DoctorProfile | null> {
    const profile = await this.prisma.doctorProfile.findUnique({
      where: { licenseNumber },
    });

    if (!profile) return null;
    return UserOrmMapper.doctorProfileToDomain(profile);
  }

  async update(profile: DoctorProfile): Promise<DoctorProfile> {
    const ormEntity = UserOrmMapper.doctorProfileToOrm(profile);

    const updated = await this.prisma.doctorProfile.update({
      where: { id: profile.id },
      data: ormEntity,
    });

    return UserOrmMapper.doctorProfileToDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.doctorProfile.delete({
      where: { id },
    });
  }

  async existsByLicenseNumber(licenseNumber: string, excludeId?: string): Promise<boolean> {
    const count = await this.prisma.doctorProfile.count({
      where: {
        licenseNumber,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
    });

    return count > 0;
  }
}
