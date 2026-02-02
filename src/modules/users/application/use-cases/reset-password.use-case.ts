import { Inject, Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { USER_REPOSITORY, IUserRepository } from '../../domain/repositories/user.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { ITwoFactorSettingsRepository, TWO_FACTOR_SETTINGS_REPOSITORY } from '../../../two-factor/domain/repositories/two-factor-settings.repository.interface';
import { IPasswordResetTokenRepository, PASSWORD_RESET_TOKEN_REPOSITORY } from '../../domain/repositories/password-reset-token.repository.interface';
import { TwoFactorContext } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class ResetPasswordUseCase {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepo: IUserRepository,
    @Inject(TWO_FACTOR_SETTINGS_REPOSITORY) private readonly settingsRepo: ITwoFactorSettingsRepository,
    @Inject(PASSWORD_RESET_TOKEN_REPOSITORY) private readonly resetTokenRepo: IPasswordResetTokenRepository,
  ) {}

  async execute(identifier: string, newPassword: string, resetToken?: string) {
    let user: User | null = null;
    if (identifier.includes('@')) {
      user = await this.userRepo.findByEmail(identifier, false);
    } else {
      user = await this.userRepo.findByPhoneNumber(identifier, false);
    }

    if (!user) throw new NotFoundException('User not found');

    // Check if 2FA is enabled for FORGOT_PASSWORD context
    const settings = await this.settingsRepo.findByUserAndContext(user.id, TwoFactorContext.FORGOT_PASSWORD);
    const is2FAEnabled = settings ? settings.enabled : false;

    if (is2FAEnabled) {
      // Verify reset token is provided
      if (!resetToken) {
        throw new BadRequestException('Reset token required. Please verify OTP first using /api/two-factor/verify-otp');
      }

      // Find and validate reset token
      const tokenRecord = await this.resetTokenRepo.findByToken(resetToken);
      
      if (!tokenRecord) {
        throw new BadRequestException('Invalid reset token');
      }

      if (tokenRecord.used) {
        throw new BadRequestException('Reset token already used');
      }

      if (new Date(tokenRecord.expiresAt) < new Date()) {
        throw new BadRequestException('Reset token expired. Please request a new OTP.');
      }

      if (tokenRecord.userId !== user.id) {
        throw new BadRequestException('Reset token does not match user');
      }

      // Mark token as used
      await this.resetTokenRepo.markAsUsed(tokenRecord.id);
    }

    // Reset password
    const hashed = await bcrypt.hash(newPassword, 10);
    user.updatePassword(hashed);
    return await this.userRepo.update(user);
  }
}
