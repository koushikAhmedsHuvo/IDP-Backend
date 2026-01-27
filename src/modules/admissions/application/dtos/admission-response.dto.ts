import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AddressResponseDto {
  @ApiProperty({ example: '123 Main St' })
  street: string;

  @ApiProperty({ example: 'Dhaka' })
  city: string;

  @ApiProperty({ example: 'Dhaka' })
  state: string;

  @ApiProperty({ example: '1207' })
  zipCode: string;

  @ApiProperty({ example: 'Bangladesh' })
  country: string;
}

export class AdmissionResponseDto {
  @ApiProperty({ example: 'uuid-here', description: 'Unique admission ID' })
  id: string;

  @ApiProperty({ example: 'REG-2026-0001', description: 'Unique registration number' })
  registrationNumber: string;

  @ApiProperty({ example: '2026-01-26T10:00:00Z', description: 'Admission date and time' })
  admissionDate: string;

  @ApiProperty({ example: 'John Doe', description: 'Patient full name' })
  patientName: string;

  @ApiProperty({ example: 35, description: 'Patient age' })
  age: number;

  @ApiProperty({ example: '1990-01-15', description: 'Patient date of birth' })
  dateOfBirth: string;

  @ApiProperty({ example: 'MALE', enum: ['MALE', 'FEMALE', 'OTHER'], description: 'Patient sex' })
  sex: string;

  @ApiProperty({ type: AddressResponseDto, description: 'Patient address' })
  address: AddressResponseDto;

  @ApiProperty({ example: '+8801712345678', description: 'Patient mobile number' })
  mobile: string;

  @ApiPropertyOptional({ example: '1234567890123', description: 'National ID number' })
  nidNumber?: string;

  @ApiPropertyOptional({ example: '/uploads/nid-front.jpg', description: 'NID front image URL' })
  nidImageFront?: string;

  @ApiPropertyOptional({ example: '/uploads/nid-back.jpg', description: 'NID back image URL' })
  nidImageBack?: string;

  @ApiProperty({ example: '2026-01-26T10:00:00Z', description: 'Record creation timestamp' })
  createdAt: string;

  @ApiProperty({ example: '2026-01-26T10:00:00Z', description: 'Record last update timestamp' })
  updatedAt: string;
}

export class CreateAdmissionResponseDto {
  @ApiProperty({ example: 'uuid-here', description: 'Created admission ID' })
  admissionId: string;

  @ApiProperty({ example: 'Admission created successfully' })
  message: string;
}

export class AdmissionsListResponseDto {
  @ApiProperty({ type: [AdmissionResponseDto], description: 'List of admissions' })
  data: AdmissionResponseDto[];

  @ApiProperty({ example: 10, description: 'Total number of admissions' })
  total: number;
}
