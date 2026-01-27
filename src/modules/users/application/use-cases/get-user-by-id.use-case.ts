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

export interface GetUserByIdRequest {
  userId: string;
  requesterId: string;
}

@Injectable()
export class GetUserByIdUseCase implements IUseCase<GetUserByIdRequest, User> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(request: GetUserByIdRequest): Promise<User> {
    // Verify requester has permission
    const requester = await this.userRepository.findById(request.requesterId);
    if (!requester || !requester.canManageUsers()) {
      throw new InsufficientPermissionsException('view user');
    }

    const user = await this.userRepository.findById(request.userId);
    if (!user) {
      throw new UserNotFoundException(request.userId);
    }

    return user;
  }
}
