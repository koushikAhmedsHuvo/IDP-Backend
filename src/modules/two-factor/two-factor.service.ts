import { Inject, Injectable, BadRequestException, Logger } from '@nestjs/common';
import { ITwoFactorRepository, TWO_FACTOR_REPOSITORY } from './domain/repositories/two-factor.repository.interface';
import { ITwoFactorSettingsRepository, TWO_FACTOR_SETTINGS_REPOSITORY } from './domain/repositories/two-factor-settings.repository.interface';
import { NodemailerEmailProvider, IEmailProvider } from './infrastructure/providers/email.provider';
import { TextbeltSmsProvider, ISmsProvider } from './infrastructure/providers/sms.provider';
import { Channel, TwoFactorContext } from '@prisma/client';
import * as crypto from 'crypto';

@Injectable()
export class TwoFactorService {
  private readonly logger = new Logger(TwoFactorService.name);

  constructor(
    @Inject(TWO_FACTOR_REPOSITORY) private readonly repo: ITwoFactorRepository,
    @Inject(TWO_FACTOR_SETTINGS_REPOSITORY) private readonly settingsRepo: ITwoFactorSettingsRepository,
    private readonly emailProvider: NodemailerEmailProvider,
    private readonly smsProvider: TextbeltSmsProvider,
  ) {}

  private generateOtpCode() {
    return (Math.floor(100000 + Math.random() * 900000)).toString();
  }

  async isEnabled(userId: string, context: TwoFactorContext): Promise<boolean> {
    const setting = await this.settingsRepo.findByUserAndContext(userId, context);
    // Default to false if no setting exists (2FA disabled by default)
    return setting ? setting.enabled : false;
  }

  async generateAndSend(identifier: string, channel: Channel, userId?: string, context?: TwoFactorContext) {
    this.logger.log(`Generating OTP for identifier: ${identifier}, channel: ${channel}, userId: ${userId}, context: ${context}`);

    // Check if 2FA is enabled for this context (if userId and context provided)
    // For FORGOT_PASSWORD, check if enabled and only send if enabled
    if (userId && context) {
      const enabled = await this.isEnabled(userId, context);
      this.logger.log(`2FA enabled for user ${userId} and context ${context}: ${enabled}`);
      
      // For FORGOT_PASSWORD, if not enabled, don't send OTP
      if (context === TwoFactorContext.FORGOT_PASSWORD && !enabled) {
        this.logger.log(`2FA disabled for FORGOT_PASSWORD context, skipping OTP generation`);
        return; // Don't send OTP if 2FA is disabled for forgot password
      }
      
      // For other contexts, throw error if disabled
      if (context !== TwoFactorContext.FORGOT_PASSWORD && !enabled) {
        throw new BadRequestException('2FA is disabled for this context');
      }
    }

    const otp = this.generateOtpCode();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    this.logger.log(`Generated OTP for identifier: ${identifier}`);

    this.logger.log(`Creating OTP record for ${identifier}`);
    await this.repo.create({ userId, identifier, channel, otp, expiresAt });

    try {
      if (channel === 'EMAIL') {
        this.logger.log(`Sending email OTP to ${identifier}`);
        await this.emailProvider.send(identifier, 'Your OTP', `Your verification code is ${otp}`);
        this.logger.log(`Email OTP sent successfully to ${identifier}`);
      } else {
        this.logger.log(`Sending SMS OTP to ${identifier}`);
        await this.smsProvider.send(identifier, `Your verification code is ${otp}`);
        this.logger.log(`SMS OTP sent successfully to ${identifier}`);
      }
    } catch (error) {
      this.logger.error(`Failed to send OTP to ${identifier}:`, error);
      throw error;
    }
  }

  async verify(identifier: string, channel: Channel, otp: string) {
    const record = await this.repo.findLatest(identifier, channel);
    if (!record) throw new BadRequestException('OTP not found');
    if (record.verified) throw new BadRequestException('OTP already used');
    if (new Date(record.expiresAt) < new Date()) throw new BadRequestException('OTP expired');
    if (record.otp !== otp) {
      await this.repo.incrementAttempts(record.id);
      throw new BadRequestException('Invalid OTP');
    }

    await this.repo.markVerified(record.id);
    return record;
  }
}
