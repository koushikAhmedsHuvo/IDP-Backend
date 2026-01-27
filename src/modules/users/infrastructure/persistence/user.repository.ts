import { Injectable } from '@nestjs/common';
import { User, UserRole } from '../../domain/entities/user.entity';
import {
  IUserRepository,
  UserFilters,
  PaginationParams,
  PaginatedResult,
} from '../../domain/repositories/user.repository.interface';
import { PrismaService } from 'src/shared/infrastructure/database/prisma.service';
import { UserOrmMapper } from './user-orm.mapper';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(user: User): Promise<User> {
    const ormEntity = UserOrmMapper.toOrm(user);
    
    const created = await this.prisma.user.create({
      data: ormEntity,
    });

    return UserOrmMapper.toDomain(created);
  }

  async findById(id: string, includeDeleted = false): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        id,
        ...(includeDeleted ? {} : { deletedAt: null }),
      },
    });

    if (!user) return null;
    return UserOrmMapper.toDomain(user);
  }

  async findByEmail(email: string, includeDeleted = false): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        email,
        ...(includeDeleted ? {} : { deletedAt: null }),
      },
    });

    if (!user) return null;
    return UserOrmMapper.toDomain(user);
  }

  async findByPhoneNumber(phoneNumber: string, includeDeleted = false): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        phoneNumber,
        ...(includeDeleted ? {} : { deletedAt: null }),
      },
    });

    if (!user) return null;
    return UserOrmMapper.toDomain(user);
  }

  async findAll(
    filters: UserFilters,
    pagination: PaginationParams,
  ): Promise<PaginatedResult<User>> {
    const where: any = {
      ...(filters.includeDeleted ? {} : { deletedAt: null }),
    };

    if (filters.role) {
      where.role = filters.role;
    }

    if (filters.isActive !== undefined) {
      where.isActive = filters.isActive;
    }

    if (filters.search) {
      where.OR = [
        { firstName: { contains: filters.search, mode: 'insensitive' } },
        { lastName: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip: (pagination.page - 1) * pagination.limit,
        take: pagination.limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      data: users.map(user => UserOrmMapper.toDomain(user)),
      meta: {
        page: pagination.page,
        limit: pagination.limit,
        total,
        totalPages: Math.ceil(total / pagination.limit),
      },
    };
  }

  async update(user: User): Promise<User> {
    const ormEntity = UserOrmMapper.toOrm(user);

    const updated = await this.prisma.user.update({
      where: { id: user.id },
      data: ormEntity,
    });

    return UserOrmMapper.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        isActive: false,
      },
    });
  }

  async existsByEmail(email: string, excludeId?: string): Promise<boolean> {
    const count = await this.prisma.user.count({
      where: {
        email,
        deletedAt: null,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
    });

    return count > 0;
  }

  async existsByPhoneNumber(phoneNumber: string, excludeId?: string): Promise<boolean> {
    const count = await this.prisma.user.count({
      where: {
        phoneNumber,
        deletedAt: null,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
    });

    return count > 0;
  }
}
