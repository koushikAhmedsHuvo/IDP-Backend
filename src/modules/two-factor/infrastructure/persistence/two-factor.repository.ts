import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { ITwoFactorRepository, ITwoFactorOtp } from '../../domain/repositories/two-factor.repository.interface';
import { Channel } from '@prisma/client';

@Injectable()
export class TwoFactorRepository implements ITwoFactorRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(otp: Partial<ITwoFactorOtp>): Promise<ITwoFactorOtp> {
    const created = await this.prisma.twoFactorOtp.create({ data: otp as any });
    return created as unknown as ITwoFactorOtp;
  }

  async findLatest(identifier: string, channel: Channel): Promise<ITwoFactorOtp | null> {
    const record = await this.prisma.twoFactorOtp.findFirst({
      where: { identifier, channel },
      orderBy: { createdAt: 'desc' },
    });
    return record as unknown as ITwoFactorOtp | null;
  }

  async markVerified(id: string): Promise<void> {
    await this.prisma.twoFactorOtp.update({ where: { id }, data: { verified: true } });
  }

  async incrementAttempts(id: string): Promise<void> {
    await this.prisma.twoFactorOtp.update({ where: { id }, data: { attempts: { increment: 1 } } });
  }
}
