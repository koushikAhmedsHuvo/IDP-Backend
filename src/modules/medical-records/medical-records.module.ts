import { Module } from '@nestjs/common';
import { PrismaService } from '@shared/infrastructure/database/prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class MedicalRecordsModule {}
