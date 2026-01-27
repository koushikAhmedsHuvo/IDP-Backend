import { PartialType } from '@nestjs/swagger';
import { CreateAdmissionDto } from './create-admission.dto';
import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateAdmissionDto extends PartialType(CreateAdmissionDto) {}