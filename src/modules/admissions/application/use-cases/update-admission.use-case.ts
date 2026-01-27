import { Injectable, NotFoundException, ConflictException, Inject } from '@nestjs/common';
import { IUseCase } from '@shared/application/interfaces/use-case.interface';
import { Admission } from '../../domain/entities/admission.entity';
import { IAdmissionRepository, ADMISSION_REPOSITORY } from '../../domain/repositories/admission.repository.interface';
import { AdmissionId } from '../../domain/value-objects/admission-id.vo';
import { RegistrationNumber } from '../../domain/value-objects/registration-number.vo';
import { Sex } from '../../domain/value-objects/sex.vo';
import { Address } from '@shared/domain/value-objects/address.vo';
import { Phone } from '@shared/domain/value-objects/phone.vo';

export interface UpdateAdmissionRequest {
  admissionId: string;
  registrationNumber?: string;
  admissionDate?: Date;
  patientName?: string;
  age?: number;
  dateOfBirth?: Date;
  sex?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  mobile?: string;
  nidNumber?: string;
  nidImageFront?: string;
  nidImageBack?: string;
}

export interface UpdateAdmissionResponse {
  admissionId: string;
}

@Injectable()
export class UpdateAdmissionUseCase implements IUseCase<UpdateAdmissionRequest, UpdateAdmissionResponse> {
  constructor(
    @Inject(ADMISSION_REPOSITORY)
    private readonly admissionRepository: IAdmissionRepository,
  ) {}

  async execute(request: UpdateAdmissionRequest): Promise<UpdateAdmissionResponse> {
    const admission = await this.admissionRepository.findById(AdmissionId.fromString(request.admissionId));
    if (!admission) {
      throw new NotFoundException('Admission not found');
    }

    // Check uniqueness if updating registration number
    if (request.registrationNumber && request.registrationNumber !== admission.registrationNumber.value) {
      const existingByReg = await this.admissionRepository.findByRegistrationNumber(
        RegistrationNumber.create(request.registrationNumber),
      );
      if (existingByReg) {
        throw new ConflictException('Registration number already exists');
      }
    }

    // Check uniqueness if updating mobile
    if (request.mobile && request.mobile !== admission.mobile.value) {
      const existingByMobile = await this.admissionRepository.findByMobile(request.mobile);
      if (existingByMobile) {
        throw new ConflictException('Mobile number already exists');
      }
    }

    admission.updateDetails(
      request.patientName || admission.patientName,
      request.age ?? admission.age,
      request.dateOfBirth || admission.dateOfBirth,
      request.sex ? Sex.fromString(request.sex) : admission.sex,
      request.address ? Address.create(request.address) : admission.address,
      request.mobile ? Phone.create(request.mobile) : admission.mobile,
      request.nidNumber,
      request.nidImageFront,
      request.nidImageBack,
    );

    await this.admissionRepository.save(admission);

    return { admissionId: admission.admissionId.value };
  }
}