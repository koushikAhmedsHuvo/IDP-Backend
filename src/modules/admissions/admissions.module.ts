import { Module } from '@nestjs/common';
import { AdmissionsController } from './presentation/http/admissions.controller';
import { CreateAdmissionUseCase } from './application/use-cases/create-admission.use-case';
import { GetAdmissionUseCase } from './application/use-cases/get-admission.use-case';
import { UpdateAdmissionUseCase } from './application/use-cases/update-admission.use-case';
import { DeleteAdmissionUseCase } from './application/use-cases/delete-admission.use-case';
import { GetAllAdmissionsUseCase } from './application/use-cases/get-all-admissions.use-case';
import { AdmissionRepository } from './infrastructure/persistence/admission.repository';
import { ADMISSION_REPOSITORY } from './domain/repositories/admission.repository.interface';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { UploadModule } from '../upload/upload.module';

@Module({
  imports: [UploadModule],
  controllers: [AdmissionsController],
  providers: [
    {
      provide: ADMISSION_REPOSITORY,
      useClass: AdmissionRepository,
    },
    CreateAdmissionUseCase,
    GetAdmissionUseCase,
    UpdateAdmissionUseCase,
    DeleteAdmissionUseCase,
    GetAllAdmissionsUseCase,
    PrismaService,
  ],
  exports: [ADMISSION_REPOSITORY],
})
export class AdmissionsModule {}