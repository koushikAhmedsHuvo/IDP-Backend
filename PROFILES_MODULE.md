# Profile Management Module

## Overview
The Profile Management module allows users to create and manage their personal profiles. Each user can have one profile associated with their account.

## Features
- ✅ Create user profile
- ✅ View own profile
- ✅ View profile by ID
- ✅ View profile by user ID
- ✅ Update profile information
- ✅ Delete profile
- ✅ Avatar management
- ✅ Address information
- ✅ Emergency contact details
- ✅ Personal information (DOB, gender, blood group)

## Architecture

The module follows Clean Architecture and Domain-Driven Design principles:

```
profiles/
├── domain/
│   ├── entities/
│   │   └── profile.entity.ts         # Profile domain entity
│   ├── value-objects/
│   │   ├── address.vo.ts             # Address value object
│   │   └── emergency-contact.vo.ts   # Emergency contact value object
│   ├── repositories/
│   │   └── profile.repository.interface.ts
│   └── exceptions/
│       └── profile.exceptions.ts
├── application/
│   ├── dtos/
│   │   ├── create-profile.dto.ts
│   │   ├── update-profile.dto.ts
│   │   └── profile-response.dto.ts
│   ├── use-cases/
│   │   ├── create-profile.use-case.ts
│   │   ├── get-profile-by-id.use-case.ts
│   │   ├── get-profile-by-user-id.use-case.ts
│   │   ├── update-profile.use-case.ts
│   │   └── delete-profile.use-case.ts
│   └── mappers/
│       └── profile.mapper.ts
├── infrastructure/
│   └── persistence/
│       ├── profile.repository.ts
│       └── profile-orm.mapper.ts
└── presentation/
    └── http/
        └── profiles.controller.ts
```

## Database Schema

```sql
CREATE TABLE profiles (
  id              UUID PRIMARY KEY,
  user_id         UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  avatar          TEXT,
  bio             TEXT,
  date_of_birth   TIMESTAMP,
  gender          Gender,
  blood_group     BloodGroup,
  address         JSONB,
  emergency_contact JSONB,
  created_at      TIMESTAMP DEFAULT NOW(),
  updated_at      TIMESTAMP DEFAULT NOW()
);
```

## API Endpoints

### Create Profile
```http
POST /profiles
Authorization: Bearer {token}
Content-Type: application/json

{
  "avatar": "string",
  "bio": "string",
  "dateOfBirth": "YYYY-MM-DD",
  "gender": "MALE|FEMALE|OTHER",
  "bloodGroup": "A_POSITIVE|A_NEGATIVE|B_POSITIVE|...",
  "address": {
    "street": "string",
    "city": "string",
    "state": "string",
    "country": "string",
    "zipCode": "string"
  },
  "emergencyContact": {
    "name": "string",
    "phoneNumber": "string",
    "relationship": "string"
  }
}
```

### Get My Profile
```http
GET /profiles/me
Authorization: Bearer {token}
```

### Get Profile by ID
```http
GET /profiles/:id
Authorization: Bearer {token}
```

### Get Profile by User ID
```http
GET /profiles/user/:userId
Authorization: Bearer {token}
```

### Update Profile
```http
PATCH /profiles/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "avatar": "string",
  "bio": "string",
  "dateOfBirth": "YYYY-MM-DD",
  "gender": "MALE|FEMALE|OTHER",
  "bloodGroup": "A_POSITIVE|...",
  "address": {...},
  "emergencyContact": {...}
}
```

### Delete Profile
```http
DELETE /profiles/:id
Authorization: Bearer {token}
```

## Domain Model

### Profile Entity
- **Properties**:
  - `id`: UUID
  - `userId`: UUID (reference to User)
  - `avatar`: string (optional)
  - `bio`: string (optional)
  - `dateOfBirth`: Date (optional)
  - `gender`: Gender enum (optional)
  - `bloodGroup`: BloodGroup enum (optional)
  - `address`: Address value object (optional)
  - `emergencyContact`: EmergencyContact value object (optional)
  - `createdAt`: Date
  - `updatedAt`: Date

- **Methods**:
  - `updateAvatar(avatar: string)`
  - `updateBio(bio: string)`
  - `updatePersonalInfo(dateOfBirth, gender, bloodGroup)`
  - `updateAddress(address: Address)`
  - `updateEmergencyContact(emergencyContact: EmergencyContact)`
  - `update(updates: Partial<ProfileProps>)`
  - `age: number` (computed property)

### Value Objects

#### Address
- `street`: string
- `city`: string
- `state`: string
- `country`: string
- `zipCode`: string

#### EmergencyContact
- `name`: string
- `phoneNumber`: Phone
- `relationship`: string

## Business Rules

1. **One Profile Per User**: Each user can have only one profile
2. **Owner Access**: Users can only update/delete their own profiles
3. **Required User**: Profile must be associated with a valid user
4. **Address Validation**: All address fields are required when providing an address
5. **Emergency Contact Validation**: Name, phone number, and relationship are required
6. **Age Calculation**: Age is automatically calculated from date of birth

## Exceptions

- `ProfileNotFoundException`: Profile not found
- `ProfileAlreadyExistsException`: Profile already exists for user
- `ProfileAccessDeniedException`: User doesn't have permission to access profile

## Usage Examples

### TypeScript
```typescript
// Create profile
const profile = await createProfileUseCase.execute({
  userId: 'user-id',
  bio: 'Software Engineer',
  gender: Gender.MALE,
  bloodGroup: BloodGroup.O_POSITIVE,
  address: {
    street: '123 Main St',
    city: 'Dhaka',
    state: 'Dhaka',
    country: 'Bangladesh',
    zipCode: '1207'
  }
});

// Update profile
const updated = await updateProfileUseCase.execute({
  profileId: 'profile-id',
  requesterId: 'user-id',
  bio: 'Updated bio'
});

// Get profile
const profile = await getProfileByUserIdUseCase.execute({
  userId: 'user-id'
});
```

## Testing

Run the API tests using the REST client:
```
api-tests-profiles.http
```

## Security

- All endpoints require authentication (JWT token)
- Users can only access and modify their own profiles
- Profile deletion requires ownership verification

## Integration

The profiles module integrates with:
- **Users Module**: References user entity
- **Authentication Module**: Uses JWT authentication

## Next Steps

Consider adding:
- Profile picture upload integration
- Profile visibility settings (public/private)
- Profile completion percentage
- Profile verification status
- Social media links
- Professional information for doctors
