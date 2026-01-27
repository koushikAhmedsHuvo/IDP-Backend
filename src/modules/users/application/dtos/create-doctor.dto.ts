import { IsInt, IsNumber, IsArray, Min, IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BaseCreateUserDto } from './base-create-user.dto';

export class CreateDoctorDto extends BaseCreateUserDto {
  @ApiProperty({ example: 'Cardiology' })
  @IsString()
  @IsNotEmpty()
  specialization: string;

  @ApiProperty({ example: 'DOC123456' })
  @IsString()
  @IsNotEmpty()
  licenseNumber: string;

  @ApiProperty({ example: ['MBBS', 'MD'] })
  @IsArray()
  qualifications: string[];

  @ApiProperty({ example: 5 })
  @IsInt()
  @Min(0)
  experienceYears: number;

  @ApiProperty({ example: 500.0 })
  @IsNumber()
  @Min(0)
  consultationFee: number;
}
