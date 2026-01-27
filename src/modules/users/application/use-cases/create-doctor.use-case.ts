import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import { User, UserRole } from '../../domain/entities/user.entity';
import { DoctorProfile } from '../../domain/entities/doctor-profile.entity';
import { Email } from 'src/shared/domain/value-objects/email.vo';
import { Phone } from 'src/shared/domain/value-objects/phone.vo';
import {
  IUserRepository,
  USER_REPOSITORY,
} from '../../domain/repositories/user.repository.interface';
import {
  IDoctorProfileRepository,
  DOCTOR_PROFILE_REPOSITORY,
} from '../../domain/repositories/doctor-profile.repository.interface';
import {
  EmailAlreadyExistsException,
  PhoneNumberAlreadyExistsException,
  LicenseNumberAlreadyExistsException,
  InsufficientPermissionsException,
} from '../../domain/exceptions/user.exceptions';
import * as bcrypt from 'bcrypt';

export interface CreateDoctorRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  specialization: string;
  licenseNumber: string;
  qualifications: string[];
  experienceYears: number;
  consultationFee: number;
  createdBy: string;
}

@Injectable()
export class CreateDoctorUseCase implements IUseCase<CreateDoctorRequest, User> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(DOCTOR_PROFILE_REPOSITORY)
    private readonly doctorProfileRepository: IDoctorProfileRepository,
  ) {}

  async execute(request: CreateDoctorRequest): Promise<User> {
    // Verify creator has permission
    const creator = await this.userRepository.findById(request.createdBy);
    if (!creator || !creator.canManageUsers()) {
      throw new InsufficientPermissionsException('create doctor');
    }

    // Check if email already exists
    const existingEmail = await this.userRepository.existsByEmail(request.email);
    if (existingEmail) {
      throw new EmailAlreadyExistsException(request.email);
    }

    // Check if phone number already exists
    const existingPhone = await this.userRepository.existsByPhoneNumber(request.phoneNumber);
    if (existingPhone) {
      throw new PhoneNumberAlreadyExistsException(request.phoneNumber);
    }

    // Check if license number already exists
    const existingLicense = await this.doctorProfileRepository.existsByLicenseNumber(
      request.licenseNumber,
    );
    if (existingLicense) {
      throw new LicenseNumberAlreadyExistsException(request.licenseNumber);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(request.password, 10);

    // Create user entity
    const user = User.create({
      email: Email.create(request.email),
      phoneNumber: Phone.create(request.phoneNumber),
      password: hashedPassword,
      role: UserRole.DOCTOR,
      firstName: request.firstName,
      lastName: request.lastName,
      isActive: true,
      createdBy: request.createdBy,
    });

    // Save user
    const savedUser = await this.userRepository.create(user);

    // Create doctor profile
    const doctorProfile = DoctorProfile.create({
      userId: savedUser.id,
      licenseNumber: request.licenseNumber,
      specialization: request.specialization,
      qualifications: request.qualifications,
      experienceYears: request.experienceYears,
      consultationFee: request.consultationFee,
    });

    await this.doctorProfileRepository.create(doctorProfile);

    return savedUser;
  }
}
