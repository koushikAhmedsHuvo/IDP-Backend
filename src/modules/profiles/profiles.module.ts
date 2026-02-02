import { Module } from '@nestjs/common';
import { ProfilesController } from './presentation/http/profiles.controller';
import { CreateProfileUseCase } from './application/use-cases/create-profile.use-case';
import { GetProfileByIdUseCase } from './application/use-cases/get-profile-by-id.use-case';
import { GetProfileByUserIdUseCase } from './application/use-cases/get-profile-by-user-id.use-case';
import { UpdateProfileUseCase } from './application/use-cases/update-profile.use-case';
import { DeleteProfileUseCase } from './application/use-cases/delete-profile.use-case';
import { ProfileRepository } from './infrastructure/persistence/profile.repository';
import { PROFILE_REPOSITORY } from './domain/repositories/profile.repository.interface';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { UploadModule } from '../upload/upload.module';

@Module({
  imports: [UploadModule],
  controllers: [ProfilesController],
  providers: [
    // Use Cases
    CreateProfileUseCase,
    GetProfileByIdUseCase,
    GetProfileByUserIdUseCase,
    UpdateProfileUseCase,
    DeleteProfileUseCase,
    
    // Repositories
    {
      provide: PROFILE_REPOSITORY,
      useClass: ProfileRepository,
    },
    
    // Services
    PrismaService,
  ],
  exports: [PROFILE_REPOSITORY],
})
export class ProfilesModule {}
