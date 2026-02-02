import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateProfileDto } from '../../application/dtos/create-profile.dto';
import { UpdateProfileDto } from '../../application/dtos/update-profile.dto';
import { ProfileResponseDto } from '../../application/dtos/profile-response.dto';
import { ProfileMapper } from '../../application/mappers/profile.mapper';
import { CreateProfileUseCase } from '../../application/use-cases/create-profile.use-case';
import { GetProfileByIdUseCase } from '../../application/use-cases/get-profile-by-id.use-case';
import { GetProfileByUserIdUseCase } from '../../application/use-cases/get-profile-by-user-id.use-case';
import { UpdateProfileUseCase } from '../../application/use-cases/update-profile.use-case';
import { DeleteProfileUseCase } from '../../application/use-cases/delete-profile.use-case';
import { CurrentUser } from 'src/modules/users/presentation/http/decorators/current-user.decorator';
import { RolesGuard } from 'src/modules/users/presentation/http/guards/roles.guard';
import { AuthGuard } from 'src/shared/presentation/guards/auth.guard';
import { UploadService } from '../../../upload/infrastructure/upload.service';

@ApiTags('Profiles')
@Controller('profiles')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
export class ProfilesController {
  constructor(
    private readonly createProfileUseCase: CreateProfileUseCase,
    private readonly getProfileByIdUseCase: GetProfileByIdUseCase,
    private readonly getProfileByUserIdUseCase: GetProfileByUserIdUseCase,
    private readonly updateProfileUseCase: UpdateProfileUseCase,
    private readonly deleteProfileUseCase: DeleteProfileUseCase,
    private readonly uploadService: UploadService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create user profile' })
  @ApiResponse({ status: 201, description: 'Profile created successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 409, description: 'Profile already exists' })
  async createProfile(
    @Body() dto: CreateProfileDto,
    @CurrentUser('id') userId: string,
  ): Promise<ProfileResponseDto> {
    const profile = await this.createProfileUseCase.execute({
      ...dto,
      userId,
    });

    return ProfileMapper.toResponseDto(profile);
  }

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async getMyProfile(
    @CurrentUser('id') userId: string,
  ): Promise<ProfileResponseDto> {
    const profile = await this.getProfileByUserIdUseCase.execute({ userId });
    return ProfileMapper.toResponseDto(profile);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get profile by ID' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async getProfileById(
    @Param('id') id: string,
  ): Promise<ProfileResponseDto> {
    const profile = await this.getProfileByIdUseCase.execute({ profileId: id });
    return ProfileMapper.toResponseDto(profile);
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get profile by user ID' })
  @ApiResponse({ status: 200, description: 'Profile retrieved successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async getProfileByUserId(
    @Param('userId') userId: string,
  ): Promise<ProfileResponseDto> {
    const profile = await this.getProfileByUserIdUseCase.execute({ userId });
    return ProfileMapper.toResponseDto(profile);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update profile' })
  @ApiResponse({ status: 200, description: 'Profile updated successfully', type: ProfileResponseDto })
  @ApiResponse({ status: 403, description: 'Access denied' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async updateProfile(
    @Param('id') id: string,
    @Body() dto: UpdateProfileDto,
    @CurrentUser('id') userId: string,
  ): Promise<ProfileResponseDto> {
    const profile = await this.updateProfileUseCase.execute({
      profileId: id,
      requesterId: userId,
      ...dto,
    });

    return ProfileMapper.toResponseDto(profile);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete profile' })
  @ApiResponse({ status: 204, description: 'Profile deleted successfully' })
  @ApiResponse({ status: 403, description: 'Access denied' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  async deleteProfile(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ): Promise<void> {
    await this.deleteProfileUseCase.execute({
      profileId: id,
      requesterId: userId,
    });
  }

  @Post('upload-avatar')
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Upload profile avatar' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Avatar uploaded successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - invalid file' })
  async uploadAvatar(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<{ avatarUrl: string }> {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    if (!file.mimetype.startsWith('image/')) {
      throw new BadRequestException('Only image files are allowed');
    }

    const avatarUrl = await this.uploadService.saveFile(file);
    return { avatarUrl };
  }
}
