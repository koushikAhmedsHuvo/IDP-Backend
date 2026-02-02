import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { RolesGuard } from '../../../users/presentation/http/guards/roles.guard';
import { Roles } from '../../../users/presentation/http/decorators/roles.decorator';
import { UserRole } from '../../../users/domain/entities/user.entity';
import { CreateAdmissionUseCase } from '../../application/use-cases/create-admission.use-case';
import { GetAdmissionUseCase } from '../../application/use-cases/get-admission.use-case';
import { UpdateAdmissionUseCase } from '../../application/use-cases/update-admission.use-case';
import { DeleteAdmissionUseCase } from '../../application/use-cases/delete-admission.use-case';
import { GetAllAdmissionsUseCase } from '../../application/use-cases/get-all-admissions.use-case';
import { CreateAdmissionDto } from '../../application/dtos/create-admission.dto';
import { UpdateAdmissionDto } from '../../application/dtos/update-admission.dto';
import { AdmissionResponseDto } from '../../application/dtos/admission-response.dto';
import { UploadService } from '../../../upload/infrastructure/upload.service';

@ApiTags('Admissions')
@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('admissions')
export class AdmissionsController {
  constructor(
    private readonly createAdmissionUseCase: CreateAdmissionUseCase,
    private readonly getAdmissionUseCase: GetAdmissionUseCase,
    private readonly updateAdmissionUseCase: UpdateAdmissionUseCase,
    private readonly deleteAdmissionUseCase: DeleteAdmissionUseCase,
    private readonly getAllAdmissionsUseCase: GetAllAdmissionsUseCase,
    private readonly uploadService: UploadService,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.WARD_BOY)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create new admission',
    description: 'Register a new patient admission to the hospital',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Admission created successfully',
    type: AdmissionResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized access',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Insufficient permissions',
  })
  async create(
    @Body() createAdmissionDto: CreateAdmissionDto,
  ): Promise<AdmissionResponseDto> {
    const createResult = await this.createAdmissionUseCase.execute({
      ...createAdmissionDto,
      admissionDate: new Date(createAdmissionDto.admissionDate),
      dateOfBirth: new Date(createAdmissionDto.dateOfBirth),
    });

    // Get the full admission details
    const admission = await this.getAdmissionUseCase.execute({
      admissionId: createResult.admissionId,
    });

    return {
      id: admission.id,
      registrationNumber: admission.registrationNumber,
      admissionDate: admission.admissionDate.toISOString(),
      patientName: admission.patientName,
      age: admission.age,
      dateOfBirth: admission.dateOfBirth.toISOString(),
      sex: admission.sex,
      address: admission.address,
      mobile: admission.mobile,
      nidNumber: admission.nidNumber,
      nidImageFront: admission.nidImageFront,
      nidImageBack: admission.nidImageBack,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.WARD_BOY)
  @ApiOperation({
    summary: 'Get admission by ID',
    description: 'Retrieve detailed information about a specific admission',
  })
  @ApiParam({
    name: 'id',
    description: 'Admission ID',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Admission retrieved successfully',
    type: AdmissionResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Admission not found',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized access',
  })
  async getById(@Param('id') id: string): Promise<AdmissionResponseDto> {
    const result = await this.getAdmissionUseCase.execute({ admissionId: id });

    return {
      id: result.id,
      registrationNumber: result.registrationNumber,
      admissionDate: result.admissionDate.toISOString(),
      patientName: result.patientName,
      age: result.age,
      dateOfBirth: result.dateOfBirth.toISOString(),
      sex: result.sex,
      address: result.address,
      mobile: result.mobile,
      nidNumber: result.nidNumber,
      nidImageFront: result.nidImageFront,
      nidImageBack: result.nidImageBack,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.WARD_BOY)
  @ApiOperation({
    summary: 'Get all admissions',
    description: 'Retrieve list of all patient admissions with optional filters',
  })
  @ApiQuery({
    name: 'status',
    required: false,
    description: 'Filter by admission status',
    enum: ['ADMITTED', 'DISCHARGED', 'TRANSFERRED'],
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Admissions retrieved successfully',
    type: [AdmissionResponseDto],
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized access',
  })
  async getAll(
    @Query('status') status?: string,
  ): Promise<AdmissionResponseDto[]> {
    const result = await this.getAllAdmissionsUseCase.execute({});

    return result.admissions.map((admission) => ({
      id: admission.id,
      registrationNumber: admission.registrationNumber,
      admissionDate: admission.admissionDate.toISOString(),
      patientName: admission.patientName,
      age: admission.age,
      dateOfBirth: admission.dateOfBirth.toISOString(),
      sex: admission.sex,
      address: admission.address,
      mobile: admission.mobile,
      nidNumber: admission.nidNumber,
      nidImageFront: admission.nidImageFront,
      nidImageBack: admission.nidImageBack,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
  }

  @Put(':id')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.WARD_BOY)
  @ApiOperation({
    summary: 'Update admission',
    description: 'Update existing admission information',
  })
  @ApiParam({
    name: 'id',
    description: 'Admission ID',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Admission updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Admission not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized access',
  })
  async update(
    @Param('id') id: string,
    @Body() updateAdmissionDto: UpdateAdmissionDto,
  ): Promise<{ message: string; admissionId: string }> {
    const result = await this.updateAdmissionUseCase.execute({
      admissionId: id,
      ...updateAdmissionDto,
      admissionDate: updateAdmissionDto.admissionDate
        ? new Date(updateAdmissionDto.admissionDate)
        : undefined,
      dateOfBirth: updateAdmissionDto.dateOfBirth
        ? new Date(updateAdmissionDto.dateOfBirth)
        : undefined,
    });

    return {
      message: 'Admission updated successfully',
      admissionId: result.admissionId,
    };
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete admission',
    description: 'Delete an admission record (Admin only)',
  })
  @ApiParam({
    name: 'id',
    description: 'Admission ID',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Admission deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Admission not found',
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized access',
  })
  @ApiResponse({
    status: HttpStatus.FORBIDDEN,
    description: 'Only admins can delete admissions',
  })
  async delete(@Param('id') id: string): Promise<void> {
    await this.deleteAdmissionUseCase.execute({ admissionId: id });
  }

  @Post('upload-nid-front')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.WARD_BOY)
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Upload NID front image' })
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
  @ApiResponse({ status: 201, description: 'NID front image uploaded successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - invalid file' })
  async uploadNidFront(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<{ imageUrl: string }> {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    if (!file.mimetype.startsWith('image/')) {
      throw new BadRequestException('Only image files are allowed');
    }

    const imageUrl = await this.uploadService.saveFile(file);
    return { imageUrl };
  }

  @Post('upload-nid-back')
  @Roles(UserRole.ADMIN, UserRole.DOCTOR, UserRole.WARD_BOY)
  @UseInterceptors(FileInterceptor('file'))
  @ApiOperation({ summary: 'Upload NID back image' })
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
  @ApiResponse({ status: 201, description: 'NID back image uploaded successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - invalid file' })
  async uploadNidBack(
    @UploadedFile() file: Express.Multer.File,
  ): Promise<{ imageUrl: string }> {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    if (!file.mimetype.startsWith('image/')) {
      throw new BadRequestException('Only image files are allowed');
    }

    const imageUrl = await this.uploadService.saveFile(file);
    return { imageUrl };
  }
}
