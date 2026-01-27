import { Inject, Injectable } from '@nestjs/common';
import { IUseCase } from 'src/shared/application/interfaces/use-case.interface';
import { UserRole } from '../../domain/entities/user.entity';
import {
  IUserRepository,
  USER_REPOSITORY,
  UserFilters,
  PaginationParams,
  PaginatedResult,
} from '../../domain/repositories/user.repository.interface';
import { InsufficientPermissionsException } from '../../domain/exceptions/user.exceptions';

export interface GetUsersRequest {
  role?: UserRole;
  isActive?: boolean;
  search?: string;
  page: number;
  limit: number;
  requesterId: string;
}

export interface GetUsersResponse {
  data: any[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

@Injectable()
export class GetUsersUseCase implements IUseCase<GetUsersRequest, GetUsersResponse> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(request: GetUsersRequest): Promise<GetUsersResponse> {
    // Verify requester has permission
    const requester = await this.userRepository.findById(request.requesterId);
    if (!requester || !requester.canManageUsers()) {
      throw new InsufficientPermissionsException('view users');
    }

    const filters: UserFilters = {
      role: request.role,
      isActive: request.isActive,
      search: request.search,
      includeDeleted: false,
    };

    const pagination: PaginationParams = {
      page: request.page,
      limit: request.limit,
    };

    const result = await this.userRepository.findAll(filters, pagination);

    return {
      data: result.data,
      meta: result.meta,
    };
  }
}
