import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/infrastructure/database/prisma.service';
import { Admission } from '../../domain/entities/admission.entity';
import { IAdmissionRepository } from '../../domain/repositories/admission.repository.interface';
import { AdmissionId } from '../../domain/value-objects/admission-id.vo';
import { RegistrationNumber } from '../../domain/value-objects/registration-number.vo';
import { AdmissionMapper } from './admission.mapper';

@Injectable()
export class AdmissionRepository implements IAdmissionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(admission: Admission): Promise<void> {
    const data = AdmissionMapper.toPersistence(admission);
    await this.prisma.admission.upsert({
      where: { patientId: admission.admissionId.value },
      update: data,
      create: data,
    });
  }

  async findById(id: AdmissionId): Promise<Admission | null> {
    const prismaAdmission = await this.prisma.admission.findUnique({
      where: { patientId: id.value },
    });
    if (!prismaAdmission) return null;
    return AdmissionMapper.toDomain(prismaAdmission);
  }

  async findByRegistrationNumber(registrationNumber: RegistrationNumber): Promise<Admission | null> {
    const prismaAdmission = await this.prisma.admission.findUnique({
      where: { registrationNumber: registrationNumber.value },
    });
    if (!prismaAdmission) return null;
    return AdmissionMapper.toDomain(prismaAdmission);
  }

  async findByMobile(mobile: string): Promise<Admission | null> {
    const prismaAdmission = await this.prisma.admission.findUnique({
      where: { mobile },
    });
    if (!prismaAdmission) return null;
    return AdmissionMapper.toDomain(prismaAdmission);
  }

  async findAll(): Promise<Admission[]> {
    const prismaAdmissions = await this.prisma.admission.findMany();
    return prismaAdmissions.map(AdmissionMapper.toDomain);
  }

  async delete(id: AdmissionId): Promise<void> {
    await this.prisma.admission.delete({
      where: { patientId: id.value },
    });
  }
}