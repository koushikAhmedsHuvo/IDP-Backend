# Forgot Password Flow (Secure Token-Based)

## Overview
The forgot password flow uses a secure token-based approach with optional 2FA verification. After OTP verification, a cryptographically secure reset token is generated, which must be provided to reset the password.

## Security Features
- ✅ Cryptographically secure reset tokens (32-byte random hex)
- ✅ Single-use tokens (marked as used after password reset)
- ✅ Time-limited tokens (10-minute expiration)
- ✅ Token-user binding (token can only be used by the associated user)
- ✅ Optional 2FA enforcement based on user settings

## API Endpoints

### 1. Request Password Reset
**POST** `/api/users/forgot-password`

**Request Body:**
```json
{
  "identifier": "user@example.com",  // Email or phone number
  "channel": "EMAIL"                   // EMAIL or SMS
}
```

**Response:**
```json
{
  "message": "Request processed. If 2FA is enabled, OTP has been sent."
}
```

**Behavior:**
- Checks if user exists
- If 2FA is **enabled** for FORGOT_PASSWORD context: Sends OTP via specified channel
- If 2FA is **disabled** for FORGOT_PASSWORD context: No OTP is sent
- Returns success message in both cases

---

### 2. Verify OTP (Only if 2FA is enabled)
**POST** `/api/two-factor/verify-otp`

**Request Body:**
```json
{
  "identifier": "user@example.com",
  "channel": "EMAIL",
  "otp": "123456",
  "context": "FORGOT_PASSWORD"
}
```

**Response:**
```json
{
  "success": true,
  "message": "OTP verified successfully. Use the reset token to reset your password.",
  "data": {
    "id": "otp-record-id",
    "identifier": "user@example.com",
    "channel": "EMAIL",
    "userId": "user-id",
    "verifiedAt": "2026-02-02T10:00:00.000Z",
    "resetToken": "a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456",
    "resetTokenExpiresAt": "2026-02-02T10:10:00.000Z"
  }
}
```

**Note:** 
- This step is **required only if 2FA is enabled**
- The `resetToken` in the response must be saved and used in the next step
- Reset token expires in 10 minutes

---

### 3. Reset Password
**POST** `/api/users/forgot-password/reset`

**Request Body (2FA Disabled):**
```json
{
  "identifier": "user@example.com",
  "newPassword": "newSecurePassword123"
}
```

**Request Body (2FA Enabled):**
```json
{
  "identifier": "user@example.com",
  "newPassword": "newSecurePassword123",
  "resetToken": "a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456"
}
```

**Response:**
- **Success:**
```json
{
  "message": "Password reset successfully"
}
```

- **Error (2FA enabled, missing token):**
```json
{
  "statusCode": 400,
  "message": "Reset token required. Please verify OTP first using /api/two-factor/verify-otp",
  "error": "Bad Request"
}
```

- **Error (Invalid token):**
```json
{
  "statusCode": 400,
  "message": "Invalid reset token",
  "error": "Bad Request"
}
```

- **Error (Token already used):**
```json
{
  "statusCode": 400,
  "message": "Reset token already used",
  "error": "Bad Request"
}
```

- **Error (Token expired):**
```json
{
  "statusCode": 400,
  "message": "Reset token expired. Please request a new OTP.",
  "error": "Bad Request"
}
```

**Behavior:**
- If 2FA is **disabled**: Allows password reset immediately without token
- If 2FA is **enabled**: Validates reset token before allowing password reset
- Token is marked as used after successful password reset (single-use)

---

## Flow Diagrams

### When 2FA is Disabled:
```
User → POST /api/users/forgot-password
         ↓
     (No OTP sent)
         ↓
User → POST /api/users/forgot-password/reset
       {identifier, newPassword}
         ↓
     Password Reset ✓
```

### When 2FA is Enabled (Secure Token Flow):
```
User → POST /api/users/forgot-password
         ↓
     OTP Sent to Email/SMS
         ↓
User → POST /api/two-factor/verify-otp
       {identifier, channel, otp, context}
         ↓
     ← resetToken returned
         ↓
User → POST /api/users/forgot-password/reset
       {identifier, newPassword, resetToken}
         ↓
     Token Validated & Marked as Used
         ↓
     Password Reset ✓
```

---

## Managing 2FA Settings

### Check User's 2FA Settings
**GET** `/api/two-factor/settings/:userId`

**Response:**
```json
[
  {
    "context": "FORGOT_PASSWORD",
    "enabled": true
  },
  {
    "context": "LOGIN",
    "enabled": false
  }
]
```

### Enable/Update 2FA for Context
**POST** `/api/two-factor/settings`

**Request Body:**
```json
{
  "userId": "user-id",
  "context": "FORGOT_PASSWORD",
  "enabled": true
}
```

---

## Implementation Details

### Changes Made:

1. **Removed Endpoint:**
   - `POST /api/users/forgot-password/verify` (replaced by generic `/api/two-factor/verify-otp`)

2. **Added Database Model:**
   - `PasswordResetToken` - Stores secure reset tokens with expiration and usage tracking

3. **Updated Files:**
   - `forgot.controller.ts` - Removed verify endpoint, updated reset to accept resetToken
   - `start-forgot-password.use-case.ts` - Added user lookup and 2FA check
   - `reset-password.use-case.ts` - Validates reset token instead of checking old OTP records
   - `verify-otp.use-case.ts` - Generates and returns reset token for FORGOT_PASSWORD context
   - `two-factor.service.ts` - Made FORGOT_PASSWORD context respect user settings
   - `users.module.ts` - Added PASSWORD_RESET_TOKEN_REPOSITORY provider
   - `two-factor.module.ts` - Exported required repositories
   - `reset-password.dto.ts` - Added optional resetToken field
   - `prisma/schema.prisma` - Added PasswordResetToken model

4. **New Files:**
   - `password-reset-token.repository.interface.ts` - Repository interface
   - `password-reset-token.repository.ts` - Repository implementation

5. **New Logic:**
   - After OTP verification (FORGOT_PASSWORD context), a secure 64-char hex token is generated
   - Token is stored in database with 10-minute expiration
   - Reset password endpoint validates token before allowing password change
   - Token is marked as used after successful password reset
   - 2FA is optional and configurable per user
   - Default: 2FA is disabled if no settings exist

---

## Migration

Run the migration to create the password_reset_tokens table:
```bash
npx prisma migrate dev --name add_password_reset_tokens
npx prisma generate
```

---

## Testing the Flow

### Test Case 1: 2FA Disabled
```bash
# Step 1: Request password reset
curl -X POST http://localhost:3000/api/users/forgot-password \
  -H "Content-Type: application/json" \
  -d '{"identifier": "user@example.com", "channel": "EMAIL"}'

# Step 2: Reset password (no OTP or token needed)
curl -X POST http://localhost:3000/api/users/forgot-password/reset \
  -H "Content-Type: application/json" \
  -d '{"identifier": "user@example.com", "newPassword": "newPassword123"}'
```

### Test Case 2: 2FA Enabled (Secure Token Flow)
```bash
# Step 1: Request password reset (OTP will be sent)
curl -X POST http://localhost:3000/api/users/forgot-password \
  -H "Content-Type: application/json" \
  -d '{"identifier": "user@example.com", "channel": "EMAIL"}'

# Step 2: Verify OTP and get reset token
curl -X POST http://localhost:3000/api/two-factor/verify-otp \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "user@example.com",
    "channel": "EMAIL",
    "otp": "123456",
    "context": "FORGOT_PASSWORD"
  }'

# Response will include resetToken:
# {
#   "data": {
#     "resetToken": "a1b2c3d4e5f6...",
#     "resetTokenExpiresAt": "2026-02-02T10:10:00.000Z"
#   }
# }

# Step 3: Reset password using the reset token
curl -X POST http://localhost:3000/api/users/forgot-password/reset \
  -H "Content-Type: application/json" \
  -d '{
    "identifier": "user@example.com",
    "newPassword": "newPassword123",
    "resetToken": "a1b2c3d4e5f6..."
  }'
```

---

## Database Schema

### PasswordResetToken Model
```prisma
model PasswordResetToken {
  id         String   @id @default(uuid())
  userId     String
  token      String   @unique
  expiresAt  DateTime
  used       Boolean  @default(false)
  createdAt  DateTime @default(now())

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("password_reset_tokens")
}
```

**Fields:**
- `id`: Unique identifier for the token record
- `userId`: Reference to the user who requested password reset
- `token`: Cryptographically secure 64-character hex string
- `expiresAt`: Expiration timestamp (10 minutes from creation)
- `used`: Flag to ensure single-use
- `createdAt`: Timestamp when token was created

---

## Security Considerations

1. **Cryptographic Security:** Tokens are generated using `crypto.randomBytes(32).toString('hex')` (256-bit entropy)
2. **Single-Use Tokens:** Each token can only be used once and is marked as used after password reset
3. **Time-Limited:** Tokens expire after 10 minutes
4. **User Binding:** Token is tied to a specific user and cannot be used for other accounts
5. **Token Validation:** Multiple checks ensure token validity (exists, not used, not expired, correct user)
6. **Automatic Cleanup:** Repository includes method to delete expired/used tokens
7. **Configurable 2FA:** Security level can be adjusted per user via 2FA settings
8. **Generic Verification:** Uses standardized `/api/two-factor/verify-otp` for all OTP verifications
