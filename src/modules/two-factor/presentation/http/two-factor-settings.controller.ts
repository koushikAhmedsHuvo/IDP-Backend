import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { GetUserTwoFactorSettingsUseCase } from '../../application/use-cases/get-user-two-factor-settings.use-case';
import { UpdateTwoFactorSettingUseCase } from '../../application/use-cases/update-two-factor-setting.use-case';
import { Update2FASettingDto, Get2FASettingsResponseDto } from '../../application/dtos/two-factor-settings.dto';
import { AuthGuard } from '@shared/presentation/guards/auth.guard';
import { CurrentUser } from '@modules/users/presentation/http/decorators/current-user.decorator';

@ApiTags('Two-Factor Authentication')
@Controller('two-factor/settings')
@ApiBearerAuth()
@UseGuards(AuthGuard)
export class TwoFactorSettingsController {
  constructor(
    private readonly getSettingsUseCase: GetUserTwoFactorSettingsUseCase,
    private readonly updateSettingUseCase: UpdateTwoFactorSettingUseCase,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get user 2FA settings for all contexts' })
  @ApiResponse({ status: 200, description: 'Settings retrieved', type: [Get2FASettingsResponseDto] })
  async getSettings(@CurrentUser('id') userId: string) {
    return await this.getSettingsUseCase.execute(userId);
  }

  @Patch()
  @ApiOperation({ summary: 'Enable or disable 2FA for a specific context' })
  @ApiResponse({ status: 200, description: 'Setting updated' })
  @ApiResponse({ status: 400, description: 'Invalid context or cannot disable FORGOT_PASSWORD' })
  async updateSetting(
    @CurrentUser('id') userId: string,
    @Body() dto: Update2FASettingDto,
  ) {
    return await this.updateSettingUseCase.execute(userId, dto.context, dto.enabled);
  }
}
