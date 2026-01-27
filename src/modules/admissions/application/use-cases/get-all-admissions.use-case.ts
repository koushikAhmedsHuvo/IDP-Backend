import { Injectable, Inject } from '@nestjs/common';
import { IUseCase } from '@shared/application/interfaces/use-case.interface';
import { Admission } from '../../domain/entities/admission.entity';
import { IAdmissionRepository, ADMISSION_REPOSITORY } from '../../domain/repositories/admission.repository.interface';

export interface GetAllAdmissionsRequest {}

export interface GetAllAdmissionsResponse {
  admissions: {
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
  }[];
}

@Injectable()
export class GetAllAdmissionsUseCase implements IUseCase<GetAllAdmissionsRequest, GetAllAdmissionsResponse> {
  constructor(
    @Inject(ADMISSION_REPOSITORY)
    private readonly admissionRepository: IAdmissionRepository,
  ) {}

  async execute(request: GetAllAdmissionsRequest): Promise<GetAllAdmissionsResponse> {
    const admissions = await this.admissionRepository.findAll();
    return {
      admissions: admissions.map(admission => ({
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
      })),
    };
  }
}