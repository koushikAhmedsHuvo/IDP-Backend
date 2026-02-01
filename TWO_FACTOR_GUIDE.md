# Two-Factor Authentication (2FA) System

## Overview
The 2FA module provides a flexible, reusable OTP-based authentication system that can be used across multiple modules. Users can enable/disable 2FA per context (LOGIN, PROFILE_UPDATE, etc.), except for FORGOT_PASSWORD which is always mandatory.

## Architecture

### Contexts
Available 2FA contexts (defined in `TwoFactorContext` enum):
- `LOGIN` - User login authentication
- `FORGOT_PASSWORD` - Password reset flow (always mandatory)
- `PROFILE_UPDATE` - Profile/account updates
- `PAYMENT` - Payment transactions
- `ADMIN_ACTION` - Administrative actions

### Components

#### Domain Layer
- **Repositories**: `ITwoFactorRepository`, `ITwoFactorSettingsRepository`
- **Entities**: OTP records, user 2FA settings

#### Application Layer
- **Use Cases**:
  - `GenerateOtpUseCase` - Generate and send OTP
  - `VerifyOtpUseCase` - Verify OTP
  - `GetUserTwoFactorSettingsUseCase` - Get user's 2FA settings
  - `UpdateTwoFactorSettingUseCase` - Enable/disable 2FA per context

#### Infrastructure Layer
- **Providers**:
  - `NodemailerEmailProvider` - Email OTP delivery via SMTP
  - `TextbeltSmsProvider` - SMS OTP delivery via Textbelt API
- **Repositories**:
  - `TwoFactorRepository` - OTP storage
  - `TwoFactorSettingsRepository` - User preferences storage

## API Endpoints

### User 2FA Settings Management

#### GET /two-factor/settings
Get user's 2FA settings for all contexts.

**Headers**: `Authorization: Bearer <token>`

**Response**:
```json
[
  {
    "context": "LOGIN",
    "enabled": true,
    "updatedAt": "2026-01-29T00:00:00.000Z"
  },
  {
    "context": "PROFILE_UPDATE",
    "enabled": false,
    "updatedAt": "2026-01-29T00:00:00.000Z"
  }
]
```

#### PATCH /two-factor/settings
Enable or disable 2FA for a specific context.

**Headers**: `Authorization: Bearer <token>`

**Request Body**:
```json
{
  "context": "LOGIN",
  "enabled": false
}
```

**Response**:
```json
{
  "id": "uuid",
  "userId": "uuid",
  "context": "LOGIN",
  "enabled": false,
  "updatedAt": "2026-01-29T00:00:00.000Z"
}
```

**Note**: Cannot disable `FORGOT_PASSWORD` context (returns 400 error).

### Forgot Password Flow (Always Uses 2FA)

#### POST /users/forgot-password
Request OTP for password reset.

**Request Body**:
```json
{
  "identifier": "user@example.com",
  "channel": "EMAIL"
}
```

#### POST /users/forgot-password/verify
Verify OTP.

**Request Body**:
```json
{
  "identifier": "user@example.com",
  "channel": "EMAIL",
  "otp": "123456"
}
```

#### POST /users/forgot-password/reset
Reset password after OTP verification.

**Request Body**:
```json
{
  "identifier": "user@example.com",
  "newPassword": "newSecret123"
}
```

## Using 2FA in Other Modules

### Example: Adding 2FA to Login

1. **Import TwoFactorModule** in your module:
```typescript
import { TwoFactorModule } from '../two-factor/two-factor.module';

@Module({
  imports: [TwoFactorModule],
  // ...
})
export class AuthenticationModule {}
```

2. **Inject TwoFactorService** in your use case:
```typescript
import { TwoFactorService } from '../two-factor/two-factor.service';
import { Channel, TwoFactorContext } from '@prisma/client';

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly twoFactorService: TwoFactorService,
    // other dependencies
  ) {}

  async execute(email: string, password: string) {
    // Validate credentials first
    const user = await this.validateCredentials(email, password);
    
    // Check if 2FA is enabled for this user/context
    const is2FAEnabled = await this.twoFactorService.isEnabled(
      user.id, 
      TwoFactorContext.LOGIN
    );
    
    if (is2FAEnabled) {
      // Generate and send OTP
      await this.twoFactorService.generateAndSend(
        user.email,
        Channel.EMAIL,
        user.id,
        TwoFactorContext.LOGIN
      );
      
      return { requiresOtp: true };
    }
    
    // Continue normal login flow
    return { accessToken: '...' };
  }
}
```

3. **Create verify endpoint** for OTP:
```typescript
@Post('login/verify-otp')
async verifyLoginOtp(@Body() dto: VerifyLoginOtpDto) {
  await this.verifyOtpUseCase.execute({
    identifier: dto.email,
    channel: 'EMAIL',
    otp: dto.otp
  });
  
  // Issue access token after successful verification
  return { accessToken: '...' };
}
```

### Example: Adding 2FA to Profile Updates

```typescript
@Injectable()
export class UpdateProfileUseCase {
  constructor(
    private readonly twoFactorService: TwoFactorService,
    // other dependencies
  ) {}

  async execute(userId: string, updates: any) {
    // Check if 2FA is enabled for profile updates
    const is2FAEnabled = await this.twoFactorService.isEnabled(
      userId,
      TwoFactorContext.PROFILE_UPDATE
    );
    
    if (is2FAEnabled) {
      // Require OTP before proceeding
      throw new BadRequestException('OTP verification required');
    }
    
    // Proceed with update
    return await this.updateProfile(userId, updates);
  }
}
```

## Configuration

### Environment Variables

```env
# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-password
SMTP_FROM=no-reply@yourdomain.com

# SMS Configuration (Textbelt)
TEXTBELT_KEY=textbelt  # or your API key
```

### Default Settings

- **OTP Expiry**: 10 minutes
- **OTP Length**: 6 digits
- **Default 2FA State**: Enabled for all contexts (except user can disable non-mandatory ones)
- **Mandatory Context**: `FORGOT_PASSWORD` (cannot be disabled)

## Database Schema

### TwoFactorOtp
Stores generated OTPs.

```prisma
model TwoFactorOtp {
  id         String   @id @default(uuid())
  userId     String?
  identifier String
  channel    Channel
  otp        String
  verified   Boolean  @default(false)
  attempts   Int      @default(0)
  expiresAt  DateTime
  createdAt  DateTime @default(now())
}
```

### TwoFactorSettings
Stores user preferences per context.

```prisma
model TwoFactorSettings {
  id        String           @id @default(uuid())
  userId    String
  context   TwoFactorContext
  enabled   Boolean          @default(true)
  createdAt DateTime         @default(now())
  updatedAt DateTime         @updatedAt

  @@unique([userId, context])
}
```

## Security Best Practices

1. **Always validate user before sending OTP** - Don't reveal whether an email/phone exists
2. **Rate limit OTP generation** - Prevent spam/abuse
3. **Use HTTPS** - Protect OTPs in transit
4. **Log 2FA events** - Track suspicious activity
5. **Implement attempt limits** - Block after X failed attempts
6. **Clear expired OTPs** - Run periodic cleanup job

## Migration Steps

1. Install dependencies:
```bash
npm install nodemailer axios
npm install --save-dev @types/nodemailer
```

2. Generate Prisma client and run migration:
```bash
npx prisma generate
npx prisma migrate dev --name add_two_factor_settings
```

3. Start the application:
```bash
npm run start:dev
```

## Testing

Example test for user disabling 2FA for login:

```bash
# Get current settings
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/two-factor/settings

# Disable 2FA for login
curl -X PATCH -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"context":"LOGIN","enabled":false}' \
  http://localhost:3000/two-factor/settings

# Try to disable forgot-password (should fail)
curl -X PATCH -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"context":"FORGOT_PASSWORD","enabled":false}' \
  http://localhost:3000/two-factor/settings
```

## Future Enhancements

- TOTP (Time-based OTP) support via apps like Google Authenticator
- Backup codes for account recovery
- Trusted device management
- Biometric authentication integration
- SMS provider alternatives (Twilio, AWS SNS)
