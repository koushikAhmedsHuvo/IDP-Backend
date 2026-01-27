import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import { User, UserRole } from '../../domain/entities/user.entity';
import { WardboyProfile } from '../../domain/entities/wardboy-profile.entity';
import { Email } from 'src/shared/domain/value-objects/email.vo';
import { Phone } from 'src/shared/domain/value-objects/phone.vo';
import {
  IUserRepository,
  USER_REPOSITORY,
} from '../../domain/repositories/user.repository.interface';
import {
  IWardboyProfileRepository,
  WARDBOY_PROFILE_REPOSITORY,
} from '../../domain/repositories/wardboy-profile.repository.interface';
import {
  EmailAlreadyExistsException,
  PhoneNumberAlreadyExistsException,
  InsufficientPermissionsException,
} from '../../domain/exceptions/user.exceptions';
import * as bcrypt from 'bcrypt';

export interface CreateWardboyRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  assignedWard?: string;
  duties?: string[];
  createdBy: string;
}

@Injectable()
export class CreateWardboyUseCase implements IUseCase<CreateWardboyRequest, User> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(WARDBOY_PROFILE_REPOSITORY)
    private readonly wardboyProfileRepository: IWardboyProfileRepository,
  ) {}

  async execute(request: CreateWardboyRequest): Promise<User> {
    const creator = await this.userRepository.findById(request.createdBy);
    if (!creator || !creator.canManageUsers()) {
      throw new InsufficientPermissionsException('create wardboy');
    }

    const existingEmail = await this.userRepository.existsByEmail(request.email);
    if (existingEmail) {
      throw new EmailAlreadyExistsException(request.email);
    }

    const existingPhone = await this.userRepository.existsByPhoneNumber(request.phoneNumber);
    if (existingPhone) {
      throw new PhoneNumberAlreadyExistsException(request.phoneNumber);
    }

    const hashedPassword = await bcrypt.hash(request.password, 10);

    const user = User.create({
      email: Email.create(request.email),
      phoneNumber: Phone.create(request.phoneNumber),
      password: hashedPassword,
      role: UserRole.WARD_BOY,
      firstName: request.firstName,
      lastName: request.lastName,
      isActive: true,
      createdBy: request.createdBy,
    });

    const savedUser = await this.userRepository.create(user);

    const profile = WardboyProfile.create({
      userId: savedUser.id,
      assignedWard: request.assignedWard,
      duties: request.duties || [],
    });

    await this.wardboyProfileRepository.create(profile);

    return savedUser;
  }
}
