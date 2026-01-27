import { Injectable, ConflictException, Inject } from '@nestjs/common';
import { IUseCase } from '@shared/application/interfaces/use-case.interface';
import { Admission } from '../../domain/entities/admission.entity';
import { IAdmissionRepository, ADMISSION_REPOSITORY } from '../../domain/repositories/admission.repository.interface';
import { RegistrationNumber } from '../../domain/value-objects/registration-number.vo';
import { Sex } from '../../domain/value-objects/sex.vo';
import { Address } from '@shared/domain/value-objects/address.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';

export interface CreateAdmissionRequest {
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

export interface CreateAdmissionResponse {
  admissionId: string;
}

@Injectable()
export class CreateAdmissionUseCase implements IUseCase<CreateAdmissionRequest, CreateAdmissionResponse> {
  constructor(
    @Inject(ADMISSION_REPOSITORY)
    private readonly admissionRepository: IAdmissionRepository,
  ) {}

  async execute(request: CreateAdmissionRequest): Promise<CreateAdmissionResponse> {
    // Check if registration number already exists
    const existingByReg = await this.admissionRepository.findByRegistrationNumber(
      RegistrationNumber.create(request.registrationNumber),
    );
    if (existingByReg) {
      throw new ConflictException('Registration number already exists');
    }

    // Check if mobile already exists
    const existingByMobile = await this.admissionRepository.findByMobile(request.mobile);
    if (existingByMobile) {
      throw new ConflictException('Mobile number already exists');
    }

    const admission = Admission.create({
      registrationNumber: RegistrationNumber.create(request.registrationNumber),
      admissionDate: request.admissionDate,
      patientName: request.patientName,
      age: request.age,
      dateOfBirth: request.dateOfBirth,
      sex: Sex.fromString(request.sex),
      address: Address.create(request.address),
      mobile: Phone.create(request.mobile),
      nidNumber: request.nidNumber,
      nidImageFront: request.nidImageFront,
      nidImageBack: request.nidImageBack,
    });

    await this.admissionRepository.save(admission);

    return { admissionId: admission.admissionId.value };
  }
}