import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import { User } from '../../domain/entities/user.entity';
import {
  IUserRepository,
  USER_REPOSITORY,
} from '../../domain/repositories/user.repository.interface';
import {
  UserNotFoundException,
  InsufficientPermissionsException,
} from '../../domain/exceptions/user.exceptions';

export interface DeactivateUserRequest {
  userId: string;
  requesterId: string;
}

@Injectable()
export class DeactivateUserUseCase implements IUseCase<DeactivateUserRequest, User> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(request: DeactivateUserRequest): Promise<User> {
    // Verify requester has permission
    const requester = await this.userRepository.findById(request.requesterId);
    if (!requester || !requester.canManageUsers()) {
      throw new InsufficientPermissionsException('deactivate user');
    }

    const user = await this.userRepository.findById(request.userId);
    if (!user) {
      throw new UserNotFoundException(request.userId);
    }

    user.deactivate();

    return await this.userRepository.update(user);
  }
}
