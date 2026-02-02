import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsBoolean, IsIn } from 'class-validator';

export class Update2FASettingDto {
  @ApiProperty({ description: 'Context to enable/disable 2FA', enum: ['LOGIN', 'FORGOT_PASSWORD', 'PROFILE_UPDATE', 'PAYMENT', 'ADMIN_ACTION'], example: 'LOGIN' })
  @IsString()
  @IsIn(['LOGIN', 'FORGOT_PASSWORD', 'PROFILE_UPDATE', 'PAYMENT', 'ADMIN_ACTION'])
  context: string;

  @ApiProperty({ description: 'Enable or disable 2FA for this context', example: true })
  @IsBoolean()
  enabled: boolean;
}

export class Get2FASettingsResponseDto {
  @ApiProperty({ example: 'LOGIN' })
  context: string;

  @ApiProperty({ example: true })
  enabled: boolean;

  @ApiProperty({ example: '2026-01-29T00:00:00.000Z' })
  updatedAt: Date;
}
