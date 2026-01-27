import { IsString, IsDateString, IsInt, IsOptional, IsEnum, ValidateNested, IsNotEmpty, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum SexEnum {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}

class AddressDto {
  @ApiProperty({ example: '123 Main St', description: 'Street address' })
  @IsNotEmpty()
  @IsString()
  street: string;

  @ApiProperty({ example: 'Dhaka', description: 'City name' })
  @IsNotEmpty()
  @IsString()
  city: string;

  @ApiProperty({ example: 'Dhaka', description: 'State or division' })
  @IsNotEmpty()
  @IsString()
  state: string;

  @ApiProperty({ example: '1207', description: 'ZIP or postal code' })
  @IsNotEmpty()
  @IsString()
  zipCode: string;

  @ApiProperty({ example: 'Bangladesh', description: 'Country name' })
  @IsNotEmpty()
  @IsString()
  country: string;
}

export class CreateAdmissionDto {
  @ApiProperty({ example: 'REG-2026-0001', description: 'Unique registration number' })
  @IsNotEmpty()
  @IsString()
  registrationNumber: string;

  @ApiProperty({ example: '2026-01-26T10:00:00Z', description: 'Admission date and time' })
  @IsDateString()
  admissionDate: string;

  @ApiProperty({ example: 'John Doe', description: 'Patient full name' })
  @IsNotEmpty()
  @IsString()
  patientName: string;

  @ApiProperty({ example: 35, description: 'Patient age', minimum: 0, maximum: 150 })
  @IsInt()
  @Min(0)
  @Max(150)
  age: number;

  @ApiProperty({ example: '1990-01-15', description: 'Patient date of birth' })
  @IsDateString()
  dateOfBirth: string;

  @ApiProperty({ enum: SexEnum, example: SexEnum.MALE, description: 'Patient sex' })
  @IsEnum(SexEnum)
  sex: string;

  @ApiProperty({ type: AddressDto, description: 'Patient address' })
  @ValidateNested()
  @Type(() => AddressDto)
  address: AddressDto;

  @ApiProperty({ example: '+8801712345678', description: 'Patient mobile number (must be unique)' })
  @IsNotEmpty()
  @IsString()
  mobile: string;

  @ApiPropertyOptional({ example: '1234567890123', description: 'National ID number' })
  @IsOptional()
  @IsString()
  nidNumber?: string;

  @ApiPropertyOptional({ example: '/uploads/nid-front.jpg', description: 'NID front image URL' })
  @IsOptional()
  @IsString()
  nidImageFront?: string;

  @ApiPropertyOptional({ example: '/uploads/nid-back.jpg', description: 'NID back image URL' })
  @IsOptional()
  @IsString()
  nidImageBack?: string;
}