import { TwoFactorContext } from '@prisma/client';

export interface ITwoFactorSettings {
  id: string;
  userId: string;
  context: TwoFactorContext;
  enabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITwoFactorSettingsRepository {
  findByUserAndContext(userId: string, context: TwoFactorContext): Promise<ITwoFactorSettings | null>;
  upsert(userId: string, context: TwoFactorContext, enabled: boolean): Promise<ITwoFactorSettings>;
  findAllByUser(userId: string): Promise<ITwoFactorSettings[]>;
}

export const TWO_FACTOR_SETTINGS_REPOSITORY = Symbol('ITwoFactorSettingsRepository');
