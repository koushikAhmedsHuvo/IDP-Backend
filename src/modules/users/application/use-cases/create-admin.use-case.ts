import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import { User, UserRole } from '../../domain/entities/user.entity';
import { Email } from 'src/shared/domain/value-objects/email.vo';
import { Phone } from 'src/shared/domain/value-objects/phone.vo';
import {
  IUserRepository,
  USER_REPOSITORY,
} from '../../domain/repositories/user.repository.interface';
import {
  EmailAlreadyExistsException,
  PhoneNumberAlreadyExistsException,
  InsufficientPermissionsException,
} from '../../domain/exceptions/user.exceptions';
import * as bcrypt from 'bcrypt';

export interface CreateAdminRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  createdBy: string;
}

@Injectable()
export class CreateAdminUseCase implements IUseCase<CreateAdminRequest, User> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(request: CreateAdminRequest): Promise<User> {
    // Verify creator is SuperAdmin
    const creator = await this.userRepository.findById(request.createdBy);
    if (!creator || !creator.canCreateAdmin()) {
      throw new InsufficientPermissionsException('create admin');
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

    // Hash password
    const hashedPassword = await bcrypt.hash(request.password, 10);

    // Create user entity
    const user = User.create({
      email: Email.create(request.email),
      phoneNumber: Phone.create(request.phoneNumber),
      password: hashedPassword,
      role: UserRole.ADMIN,
      firstName: request.firstName,
      lastName: request.lastName,
      isActive: true,
      createdBy: request.createdBy,
    });

    // Save user
    return await this.userRepository.create(user);
  }
}
