import { Inject, Injectable, BadRequestException } from '@nestjs/common';
import { ITwoFactorSettingsRepository, TWO_FACTOR_SETTINGS_REPOSITORY } from '../../domain/repositories/two-factor-settings.repository.interface';
import { TwoFactorContext } from '@prisma/client';

@Injectable()
export class UpdateTwoFactorSettingUseCase {
  constructor(
    @Inject(TWO_FACTOR_SETTINGS_REPOSITORY) private readonly settingsRepo: ITwoFactorSettingsRepository,
  ) {}

  async execute(userId: string, context: string, enabled: boolean) {
    // Prevent disabling FORGOT_PASSWORD context
    if (context === TwoFactorContext.FORGOT_PASSWORD) {
      throw new BadRequestException('Cannot disable 2FA for forgot password');
    }

    const contextEnum = TwoFactorContext[context as keyof typeof TwoFactorContext];
    if (!contextEnum) {
      throw new BadRequestException('Invalid context');
    }

    return await this.settingsRepo.upsert(userId, contextEnum, enabled);
  }
}
