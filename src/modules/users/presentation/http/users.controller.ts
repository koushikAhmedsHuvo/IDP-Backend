import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CreateAdminDto } from '../../application/dtos/create-admin.dto';
import { CreateDoctorDto } from '../../application/dtos/create-doctor.dto';
import { CreateWardboyDto } from '../../application/dtos/create-wardboy.dto';
import { UpdateUserDto } from '../../application/dtos/update-user.dto';
import { GetUsersQueryDto } from '../../application/dtos/get-users-query.dto';
import {
  UserResponseDto,
  DoctorResponseDto,
  PaginatedUsersResponseDto,
} from '../../application/dtos/user-response.dto';
import { UserMapper } from '../../application/mappers/user.mapper';
import { CreateAdminUseCase } from '../../application/use-cases/create-admin.use-case';
import { CreateDoctorUseCase } from '../../application/use-cases/create-doctor.use-case';
import { CreateWardboyUseCase } from '../../application/use-cases/create-wardboy.use-case';
import { GetUsersUseCase } from '../../application/use-cases/get-users.use-case';
import { GetUserByIdUseCase } from '../../application/use-cases/get-user-by-id.use-case';
import { UpdateUserUseCase } from '../../application/use-cases/update-user.use-case';
import { ActivateUserUseCase } from '../../application/use-cases/activate-user.use-case';
import { DeactivateUserUseCase } from '../../application/use-cases/deactivate-user.use-case';
import { DeleteUserUseCase } from '../../application/use-cases/delete-user.use-case';
import { UserRole } from '../../domain/entities/user.entity';
import { Roles } from './decorators/roles.decorator';
import { CurrentUser } from './decorators/current-user.decorator';
import { RolesGuard } from './guards/roles.guard';
import { AuthGuard } from '@shared/presentation/guards/auth.guard';

@ApiTags('Users')
@Controller('users')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
export class UsersController {
  constructor(
    private readonly createAdminUseCase: CreateAdminUseCase,
    private readonly createDoctorUseCase: CreateDoctorUseCase,
    private readonly createWardboyUseCase: CreateWardboyUseCase,
    private readonly getUsersUseCase: GetUsersUseCase,
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly activateUserUseCase: ActivateUserUseCase,
    private readonly deactivateUserUseCase: DeactivateUserUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase,
  ) {}

  @Post('admin')
  // @Roles(UserRole.SUPER_ADMIN)
  @ApiOperation({ summary: 'Create admin (SuperAdmin only)' })
  @ApiResponse({ status: 201, description: 'Admin created successfully', type: UserResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async createAdmin(
    @Body() dto: CreateAdminDto,
    @CurrentUser('id') userId: string,
  ): Promise<UserResponseDto> {
    const user = await this.createAdminUseCase.execute({
      ...dto,
      createdBy: userId,
    });

    return UserMapper.toResponseDto(user);
  }

  @Post('doctor')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @ApiOperation({ summary: 'Create doctor (Admin only)' })
  @ApiResponse({ status: 201, description: 'Doctor created successfully', type: DoctorResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async createDoctor(
    @Body() dto: CreateDoctorDto,
    @CurrentUser('id') userId: string,
  ): Promise<UserResponseDto> {
    const user = await this.createDoctorUseCase.execute({
      ...dto,
      createdBy: userId,
    });

    return UserMapper.toResponseDto(user);
  }

  @Post('ward-boy')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @ApiOperation({ summary: 'Create ward boy (Admin only)' })
  @ApiResponse({ status: 201, description: 'Ward boy created successfully', type: UserResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async createWardBoy(
    @Body() dto: CreateWardboyDto,
    @CurrentUser('id') userId: string,
  ): Promise<UserResponseDto> {
    const user = await this.createWardboyUseCase.execute({
      ...dto,
      createdBy: userId,
    });

    return UserMapper.toResponseDto(user);
  }

  @Get()
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'Users retrieved successfully', type: PaginatedUsersResponseDto })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async getUsers(
    @Query() query: GetUsersQueryDto,
    @CurrentUser('id') userId: string,
  ): Promise<PaginatedUsersResponseDto> {
    const result = await this.getUsersUseCase.execute({
      role: query.role as unknown as UserRole,
      isActive: query.isActive,
      search: query.search,
      page: query.page || 1,
      limit: query.limit || 10,
      requesterId: userId,
    });

    return {
      data: UserMapper.toResponseDtoList(result.data),
      meta: result.meta,
    };
  }

  @Get(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiResponse({ status: 200, description: 'User retrieved successfully', type: UserResponseDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async getUserById(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ): Promise<UserResponseDto> {
    const user = await this.getUserByIdUseCase.execute({
      userId: id,
      requesterId: userId,
    });

    return UserMapper.toResponseDto(user);
  }

  @Patch(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @ApiOperation({ summary: 'Update user' })
  @ApiResponse({ status: 200, description: 'User updated successfully', type: UserResponseDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async updateUser(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
    @CurrentUser('id') userId: string,
  ): Promise<UserResponseDto> {
    const user = await this.updateUserUseCase.execute({
      userId: id,
      ...dto,
      requesterId: userId,
    });

    return UserMapper.toResponseDto(user);
  }

  @Patch(':id/activate')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Activate user' })
  @ApiResponse({ status: 200, description: 'User activated successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async activateUser(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ): Promise<{ message: string; user: UserResponseDto }> {
    const user = await this.activateUserUseCase.execute({
      userId: id,
      requesterId: userId,
    });

    return {
      message: 'User activated successfully',
      user: UserMapper.toResponseDto(user),
    };
  }

  @Patch(':id/deactivate')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Deactivate user' })
  @ApiResponse({ status: 200, description: 'User deactivated successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async deactivateUser(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ): Promise<{ message: string; user: UserResponseDto }> {
    const user = await this.deactivateUserUseCase.execute({
      userId: id,
      requesterId: userId,
    });

    return {
      message: 'User deactivated successfully',
      user: UserMapper.toResponseDto(user),
    };
  }

  @Delete(':id')
  @Roles(UserRole.SUPER_ADMIN, UserRole.ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete user (soft delete)' })
  @ApiResponse({ status: 200, description: 'User deleted successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async deleteUser(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ): Promise<{ message: string; deletedAt: Date }> {
    return await this.deleteUserUseCase.execute({
      userId: id,
      requesterId: userId,
    });
  }
}
