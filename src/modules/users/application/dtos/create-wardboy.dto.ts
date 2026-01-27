import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsArray } from 'class-validator';
import { BaseCreateUserDto } from './base-create-user.dto';

export class CreateWardboyDto extends BaseCreateUserDto {
  @ApiProperty({ example: 'Ward A' })
  @IsOptional()
  @IsString()
  assignedWard?: string;

  @ApiProperty({ example: ['cleaning', 'patient-assist'] })
  @IsOptional()
  @IsArray()
  duties?: string[];
}
