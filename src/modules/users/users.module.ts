import { Module, forwardRef } from '@nestjs/common';
import { UsersController } from './presentation/http/users.controller';
import { ForgotController } from './presentation/http/forgot.controller';
import { CreateAdminUseCase } from './application/use-cases/create-admin.use-case';
import { CreateDoctorUseCase } from './application/use-cases/create-doctor.use-case';
import { CreateWardboyUseCase } from './application/use-cases/create-wardboy.use-case';
import { GetUsersUseCase } from './application/use-cases/get-users.use-case';
import { GetUserByIdUseCase } from './application/use-cases/get-user-by-id.use-case';
import { UpdateUserUseCase } from './application/use-cases/update-user.use-case';
import { ActivateUserUseCase } from './application/use-cases/activate-user.use-case';
import { DeactivateUserUseCase } from './application/use-cases/deactivate-user.use-case';
import { DeleteUserUseCase } from './application/use-cases/delete-user.use-case';
import { UserRepository } from './infrastructure/persistence/user.repository';
import { DoctorProfileRepository } from './infrastructure/persistence/doctor-profile.repository';
import { WardboyProfileRepository } from './infrastructure/persistence/wardboy-profile.repository';
import { PasswordResetTokenRepository } from './infrastructure/persistence/password-reset-token.repository';
import { USER_REPOSITORY } from './domain/repositories/user.repository.interface';
import { DOCTOR_PROFILE_REPOSITORY } from './domain/repositories/doctor-profile.repository.interface';
import { WARDBOY_PROFILE_REPOSITORY } from './domain/repositories/wardboy-profile.repository.interface';
import { PASSWORD_RESET_TOKEN_REPOSITORY } from './domain/repositories/password-reset-token.repository.interface';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { TwoFactorModule } from '../two-factor/two-factor.module';
import { StartForgotPasswordUseCase } from './application/use-cases/start-forgot-password.use-case';
import { ResetPasswordUseCase } from './application/use-cases/reset-password.use-case';

@Module({
  controllers: [UsersController, ForgotController],
  providers: [
    // Use Cases
    CreateAdminUseCase,
    CreateDoctorUseCase,
    CreateWardboyUseCase,
    GetUsersUseCase,
    GetUserByIdUseCase,
    UpdateUserUseCase,
    ActivateUserUseCase,
    DeactivateUserUseCase,
    DeleteUserUseCase,
    
    // Repositories
    {
      provide: USER_REPOSITORY,
      useClass: UserRepository,
    },
    {
      provide: DOCTOR_PROFILE_REPOSITORY,
      useClass: DoctorProfileRepository,
    },
    {
      provide: WARDBOY_PROFILE_REPOSITORY,
      useClass: WardboyProfileRepository,
    },
    {
      provide: PASSWORD_RESET_TOKEN_REPOSITORY,
      useClass: PasswordResetTokenRepository,
    },
    
    // Services
    PrismaService,
    // Forgot-password
    StartForgotPasswordUseCase,
    ResetPasswordUseCase,
  ],
  imports: [forwardRef(() => TwoFactorModule)],
  exports: [USER_REPOSITORY, DOCTOR_PROFILE_REPOSITORY, WARDBOY_PROFILE_REPOSITORY, PASSWORD_RESET_TOKEN_REPOSITORY],
})
export class UsersModule {}
