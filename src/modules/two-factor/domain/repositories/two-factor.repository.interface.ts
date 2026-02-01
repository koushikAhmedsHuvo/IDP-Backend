import { Channel } from '@prisma/client';

export interface ITwoFactorOtp {
  id: string;
  userId?: string | null;
  identifier: string;
  channel: Channel;
  otp: string;
  verified: boolean;
  attempts: number;
  expiresAt: Date;
  createdAt: Date;
}

export interface ITwoFactorRepository {
  create(otp: Partial<ITwoFactorOtp>): Promise<ITwoFactorOtp>;
  findLatest(identifier: string, channel: Channel): Promise<ITwoFactorOtp | null>;
  markVerified(id: string): Promise<void>;
  incrementAttempts(id: string): Promise<void>;
}

export const TWO_FACTOR_REPOSITORY = Symbol('ITwoFactorRepository');
