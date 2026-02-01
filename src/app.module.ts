import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import configs from './config';
import { PrismaService } from '@shared/infrastructure/database/prisma.service';
import { DoctorsModule } from '@modules/doctors/doctors.module';
import { AppointmentsModule } from '@modules/appointments/appointments.module';
import { BillingModule } from '@modules/billing/billing.module';
import { MedicalRecordsModule } from '@modules/medical-records/medical-records.module';
import { AuthenticationModule } from '@modules/authentication/authentication.module';
import { NotificationsModule } from '@modules/notifications/notifications.module';
import { AdmissionsModule } from '@modules/admissions/admissions.module';
import { UploadModule } from '@modules/upload/upload.module';
import { UsersModule } from '@modules/users/users.module';
import { ProfilesModule } from '@modules/profiles/profiles.module';
import { TwoFactorModule } from '@modules/two-factor/two-factor.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: configs,
      envFilePath: '.env',
    }),
    EventEmitterModule.forRoot({
      wildcard: true,
      delimiter: '.',
      maxListeners: 10,
    }),
    UsersModule,
    ProfilesModule,
    TwoFactorModule,
    DoctorsModule,
    AppointmentsModule,
    BillingModule,
    MedicalRecordsModule,
    AuthenticationModule,
    NotificationsModule,
    AdmissionsModule,
    UploadModule,
  ],
  providers: [PrismaService],
})
export class AppModule {}
