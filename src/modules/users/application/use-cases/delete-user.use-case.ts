import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import {
  IUserRepository,
  USER_REPOSITORY,
} from '../../domain/repositories/user.repository.interface';
import {
  UserNotFoundException,
  InsufficientPermissionsException,
  UserAlreadyDeletedException,
} from '../../domain/exceptions/user.exceptions';

export interface DeleteUserRequest {
  userId: string;
  requesterId: string;
}

export interface DeleteUserResponse {
  message: string;
  deletedAt: Date;
}

@Injectable()
export class DeleteUserUseCase implements IUseCase<DeleteUserRequest, DeleteUserResponse> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(request: DeleteUserRequest): Promise<DeleteUserResponse> {
    // Verify requester has permission
    const requester = await this.userRepository.findById(request.requesterId);
    if (!requester || !requester.canManageUsers()) {
      throw new InsufficientPermissionsException('delete user');
    }

    const user = await this.userRepository.findById(request.userId, true);
    if (!user) {
      throw new UserNotFoundException(request.userId);
    }

    if (user.isDeleted) {
      throw new UserAlreadyDeletedException(request.userId);
    }

    user.softDelete();
    const updatedUser = await this.userRepository.update(user);

    return {
      message: 'User deleted successfully',
      deletedAt: updatedUser.deletedAt!,
    };
  }
}
