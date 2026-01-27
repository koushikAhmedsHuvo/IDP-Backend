import { DoctorProfile } from '../entities/doctor-profile.entity';

export interface IDoctorProfileRepository {
  create(profile: DoctorProfile): Promise<DoctorProfile>;
  findById(id: string): Promise<DoctorProfile | null>;
  findByUserId(userId: string): Promise<DoctorProfile | null>;
  findByLicenseNumber(licenseNumber: string): Promise<DoctorProfile | null>;
  update(profile: DoctorProfile): Promise<DoctorProfile>;
  delete(id: string): Promise<void>;
  existsByLicenseNumber(licenseNumber: string, excludeId?: string): Promise<boolean>;
}

export const DOCTOR_PROFILE_REPOSITORY = Symbol('IDoctorProfileRepository');
