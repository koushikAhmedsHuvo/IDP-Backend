import { Injectable } from '@nestjs/common';
import { WardboyProfile } from '../../domain/entities/wardboy-profile.entity';
import { IWardboyProfileRepository } from '../../domain/repositories/wardboy-profile.repository.interface';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { UserOrmMapper } from './user-orm.mapper';

@Injectable()
export class WardboyProfileRepository implements IWardboyProfileRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(profile: WardboyProfile): Promise<WardboyProfile> {
    const ormEntity = UserOrmMapper.wardboyProfileToOrm(profile);

    const created = await this.prisma.wardboyProfile.create({ data: ormEntity });
    return UserOrmMapper.wardboyProfileToDomain(created);
  }

  async findById(id: string): Promise<WardboyProfile | null> {
    const profile = await this.prisma.wardboyProfile.findUnique({ where: { id } });
    if (!profile) return null;
    return UserOrmMapper.wardboyProfileToDomain(profile);
  }

  async findByUserId(userId: string): Promise<WardboyProfile | null> {
    const profile = await this.prisma.wardboyProfile.findUnique({ where: { userId } });
    if (!profile) return null;
    return UserOrmMapper.wardboyProfileToDomain(profile);
  }

  async update(profile: WardboyProfile): Promise<WardboyProfile> {
    const ormEntity = UserOrmMapper.wardboyProfileToOrm(profile);
    const updated = await this.prisma.wardboyProfile.update({ where: { id: profile.id }, data: ormEntity });
    return UserOrmMapper.wardboyProfileToDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.wardboyProfile.delete({ where: { id } });
  }
}
