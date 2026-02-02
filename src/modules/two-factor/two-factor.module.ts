import { Module, forwardRef } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { TwoFactorService } from './two-factor.service';
import { TwoFactorRepository } from './infrastructure/persistence/two-factor.repository';
import { TwoFactorSettingsRepository } from './infrastructure/persistence/two-factor-settings.repository';
import { TWO_FACTOR_REPOSITORY } from './domain/repositories/two-factor.repository.interface';
import { TWO_FACTOR_SETTINGS_REPOSITORY } from './domain/repositories/two-factor-settings.repository.interface';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { NodemailerEmailProvider } from './infrastructure/providers/email.provider';
import { TextbeltSmsProvider } from './infrastructure/providers/sms.provider';
import { GenerateOtpUseCase } from './application/use-cases/generate-otp.use-case';
import { VerifyOtpUseCase } from './application/use-cases/verify-otp.use-case';
import { GetUserTwoFactorSettingsUseCase } from './application/use-cases/get-user-two-factor-settings.use-case';
import { UpdateTwoFactorSettingUseCase } from './application/use-cases/update-two-factor-setting.use-case';
import { TwoFactorController } from './presentation/http/two-factor.controller';
import { TwoFactorSettingsController } from './presentation/http/two-factor-settings.controller';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: process.env.JWT_EXPIRATION },
    }),
    forwardRef(() => UsersModule),
  ],
  controllers: [TwoFactorController, TwoFactorSettingsController],
  providers: [
    TwoFactorService,
    GenerateOtpUseCase,
    VerifyOtpUseCase,
    GetUserTwoFactorSettingsUseCase,
    UpdateTwoFactorSettingUseCase,
    {
      provide: TWO_FACTOR_REPOSITORY,
      useClass: TwoFactorRepository,
    },
    {
      provide: TWO_FACTOR_SETTINGS_REPOSITORY,
      useClass: TwoFactorSettingsRepository,
    },
    PrismaService,
    NodemailerEmailProvider,
    TextbeltSmsProvider,
  ],
  exports: [
    GenerateOtpUseCase,
    VerifyOtpUseCase,
    TwoFactorService,
    TWO_FACTOR_REPOSITORY,
    TWO_FACTOR_SETTINGS_REPOSITORY,
  ],
})
export class TwoFactorModule {}
