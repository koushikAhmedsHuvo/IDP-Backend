import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { ITwoFactorSettingsRepository, ITwoFactorSettings } from '../../domain/repositories/two-factor-settings.repository.interface';
import { TwoFactorContext } from '@prisma/client';

@Injectable()
export class TwoFactorSettingsRepository implements ITwoFactorSettingsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserAndContext(userId: string, context: TwoFactorContext): Promise<ITwoFactorSettings | null> {
    const record = await this.prisma.twoFactorSettings.findUnique({
      where: { userId_context: { userId, context } },
    });
    return record as unknown as ITwoFactorSettings | null;
  }

  async upsert(userId: string, context: TwoFactorContext, enabled: boolean): Promise<ITwoFactorSettings> {
    const record = await this.prisma.twoFactorSettings.upsert({
      where: { userId_context: { userId, context } },
      create: { userId, context, enabled },
      update: { enabled },
    });
    return record as unknown as ITwoFactorSettings;
  }

  async findAllByUser(userId: string): Promise<ITwoFactorSettings[]> {
    const records = await this.prisma.twoFactorSettings.findMany({ where: { userId } });
    return records as unknown as ITwoFactorSettings[];
  }
}
