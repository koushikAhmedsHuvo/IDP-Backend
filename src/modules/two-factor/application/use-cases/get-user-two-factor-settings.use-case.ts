import { Inject, Injectable } from '@nestjs/common';
import { ITwoFactorSettingsRepository, TWO_FACTOR_SETTINGS_REPOSITORY } from '../../domain/repositories/two-factor-settings.repository.interface';
import { TwoFactorContext } from '@prisma/client';

@Injectable()
export class GetUserTwoFactorSettingsUseCase {
  constructor(
    @Inject(TWO_FACTOR_SETTINGS_REPOSITORY) private readonly settingsRepo: ITwoFactorSettingsRepository,
  ) {}

  async execute(userId: string) {
    return await this.settingsRepo.findAllByUser(userId);
  }
}
