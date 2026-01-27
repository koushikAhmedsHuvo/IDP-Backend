import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import { User } from '../../domain/entities/user.entity';
import { Phone } from 'src/shared/domain/value-objects/phone.vo';
import {
  IUserRepository,
  USER_REPOSITORY,
} from '../../domain/repositories/user.repository.interface';
import {
  UserNotFoundException,
  InsufficientPermissionsException,
  PhoneNumberAlreadyExistsException,
} from '../../domain/exceptions/user.exceptions';

export interface UpdateUserRequest {
  userId: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  requesterId: string;
}

@Injectable()
export class UpdateUserUseCase implements IUseCase<UpdateUserRequest, User> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(request: UpdateUserRequest): Promise<User> {
    // Verify requester has permission
    const requester = await this.userRepository.findById(request.requesterId);
    if (!requester || !requester.canManageUsers()) {
      throw new InsufficientPermissionsException('update user');
    }

    const user = await this.userRepository.findById(request.userId);
    if (!user) {
      throw new UserNotFoundException(request.userId);
    }

    // Check if new phone number already exists
    if (request.phoneNumber) {
      const existingPhone = await this.userRepository.existsByPhoneNumber(
        request.phoneNumber,
        request.userId,
      );
      if (existingPhone) {
        throw new PhoneNumberAlreadyExistsException(request.phoneNumber);
      }
    }

    // Update user
    const phoneNumber = request.phoneNumber ? Phone.create(request.phoneNumber) : undefined;
    user.updateProfile(request.firstName, request.lastName, phoneNumber);

    return await this.userRepository.update(user);
  }
}
