import { Injectable } from '@nestjs/common';
import { Profile } from '../../domain/entities/profile.entity';
import { IProfileRepository } from '../../domain/repositories/profile.repository.interface';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { ProfileOrmMapper } from './profile-orm.mapper';

@Injectable()
export class ProfileRepository implements IProfileRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(profile: Profile): Promise<Profile> {
    const ormEntity = ProfileOrmMapper.toOrm(profile);
    
    const created = await this.prisma.profile.create({
      data: ormEntity,
    });

    return ProfileOrmMapper.toDomain(created);
  }

  async findById(id: string): Promise<Profile | null> {
    const profile = await this.prisma.profile.findUnique({
      where: { id },
    });

    if (!profile) return null;
    return ProfileOrmMapper.toDomain(profile);
  }

  async findByUserId(userId: string): Promise<Profile | null> {
    const profile = await this.prisma.profile.findUnique({
      where: { userId },
    });

    if (!profile) return null;
    return ProfileOrmMapper.toDomain(profile);
  }

  async update(profile: Profile): Promise<Profile> {
    const ormEntity = ProfileOrmMapper.toOrm(profile);
    
    const updated = await this.prisma.profile.update({
      where: { id: profile.id },
      data: {
        avatar: ormEntity.avatar,
        bio: ormEntity.bio,
        dateOfBirth: ormEntity.dateOfBirth,
        gender: ormEntity.gender,
        bloodGroup: ormEntity.bloodGroup,
        address: ormEntity.address,
        emergencyContact: ormEntity.emergencyContact,
      },
    });

    return ProfileOrmMapper.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.profile.delete({
      where: { id },
    });
  }

  async existsByUserId(userId: string): Promise<boolean> {
    const count = await this.prisma.profile.count({
      where: { userId },
    });
    return count > 0;
  }
}
