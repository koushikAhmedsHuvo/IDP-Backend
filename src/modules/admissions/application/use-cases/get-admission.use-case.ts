import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { IUseCase } from '@shared/application/interfaces/use-case.interface';
import { Admission } from '../../domain/entities/admission.entity';
import { IAdmissionRepository, ADMISSION_REPOSITORY } from '../../domain/repositories/admission.repository.interface';
import { AdmissionId } from '../../domain/value-objects/admission-id.vo';

export interface GetAdmissionRequest {
  admissionId: string;
}

export interface GetAdmissionResponse {
  id: string;
  registrationNumber: string;
  admissionDate: Date;
  patientName: string;
  age: number;
  dateOfBirth: Date;
  sex: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  mobile: string;
  nidNumber?: string;
  nidImageFront?: string;
  nidImageBack?: string;
}

@Injectable()
export class GetAdmissionUseCase implements IUseCase<GetAdmissionRequest, GetAdmissionResponse> {
  constructor(
    @Inject(ADMISSION_REPOSITORY)
    private readonly admissionRepository: IAdmissionRepository,
  ) {}

  async execute(request: GetAdmissionRequest): Promise<GetAdmissionResponse> {
    const admission = await this.admissionRepository.findById(AdmissionId.fromString(request.admissionId));
    if (!admission) {
      throw new NotFoundException('Admission not found');
    }

    return {
      id: admission.admissionId.value,
      registrationNumber: admission.registrationNumber.value,
      admissionDate: admission.admissionDate,
      patientName: admission.patientName,
      age: admission.age,
      dateOfBirth: admission.dateOfBirth,
      sex: admission.sex.value,
      address: {
        street: admission.address.street,
        city: admission.address.city,
        state: admission.address.state,
        zipCode: admission.address.zipCode,
        country: admission.address.country,
      },
      mobile: admission.mobile.value,
      nidNumber: admission.nidNumber,
      nidImageFront: admission.nidImageFront,
      nidImageBack: admission.nidImageBack,
    };
  }
}