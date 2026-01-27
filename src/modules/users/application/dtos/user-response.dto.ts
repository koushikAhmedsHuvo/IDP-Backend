import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  phoneNumber: string;

  @ApiProperty()
  role: string;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty({ required: false })
  updatedAt?: Date;
}

export class DoctorResponseDto extends UserResponseDto {
  @ApiProperty()
  specialization: string;

  @ApiProperty()
  licenseNumber: string;

  @ApiProperty()
  qualifications: string[];

  @ApiProperty()
  experienceYears: number;

  @ApiProperty()
  consultationFee: number;
}

export class PatientResponseDto extends UserResponseDto {
  @ApiProperty()
  dateOfBirth: Date;

  @ApiProperty()
  gender: string;

  @ApiProperty({ required: false })
  bloodGroup?: string;

  @ApiProperty({ type: [String] })
  allergies: string[];
}

export class PaginatedUsersResponseDto {
  @ApiProperty({ type: [UserResponseDto] })
  data: UserResponseDto[];

  @ApiProperty()
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
