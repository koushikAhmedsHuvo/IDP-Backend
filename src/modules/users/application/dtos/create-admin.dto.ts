import { ApiProperty } from '@nestjs/swagger';
import { BaseCreateUserDto } from './base-create-user.dto';

export class CreateAdminDto extends BaseCreateUserDto {
  // @ApiProperty({ example: '[]' })
  // permissions?: any;
}
