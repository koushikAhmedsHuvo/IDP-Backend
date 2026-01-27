import { User, UserRole } from '../entities/user.entity';

export interface UserFilters {
  role?: UserRole;
  isActive?: boolean;
  search?: string;
  includeDeleted?: boolean;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface IUserRepository {
  create(user: User): Promise<User>;
  findById(id: string, includeDeleted?: boolean): Promise<User | null>;
  findByEmail(email: string, includeDeleted?: boolean): Promise<User | null>;
  findByPhoneNumber(phoneNumber: string, includeDeleted?: boolean): Promise<User | null>;
  findAll(filters: UserFilters, pagination: PaginationParams): Promise<PaginatedResult<User>>;
  update(user: User): Promise<User>;
  delete(id: string): Promise<void>;
  existsByEmail(email: string, excludeId?: string): Promise<boolean>;
  existsByPhoneNumber(phoneNumber: string, excludeId?: string): Promise<boolean>;
}

export const USER_REPOSITORY = Symbol('IUserRepository');
