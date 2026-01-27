import { Admission } from '../entities/admission.entity';
import { AdmissionId } from '../value-objects/admission-id.vo';
import { RegistrationNumber } from '../value-objects/registration-number.vo';

export interface IAdmissionRepository {
  save(admission: Admission): Promise<void>;
  findById(id: AdmissionId): Promise<Admission | null>;
  findByRegistrationNumber(registrationNumber: RegistrationNumber): Promise<Admission | null>;
  findByMobile(mobile: string): Promise<Admission | null>;
  findAll(): Promise<Admission[]>;
  delete(id: AdmissionId): Promise<void>;
}

export const ADMISSION_REPOSITORY = Symbol('IAdmissionRepository');