import { IsNotEmpty, IsString, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Channel, TwoFactorContext } from '@prisma/client';

export class GenerateOtpDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({ enum: Channel, example: 'EMAIL' })
  @IsEnum(Channel)
  @IsNotEmpty()
  channel: Channel;

  @ApiPropertyOptional({ example: 'user-uuid' })
  @IsOptional()
  @IsString()
  userId?: string;

  @ApiPropertyOptional({ enum: TwoFactorContext, example: 'LOGIN' })
  @IsOptional()
  @IsEnum(TwoFactorContext)
  context?: TwoFactorContext;
}
