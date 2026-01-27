# User Management Module - Setup Guide

## Overview
This implementation adds a comprehensive user management system with role-based access control (RBAC) to the Hospital Management System.

## Features Implemented

### 1. **Role Hierarchy**
- **SuperAdmin**: Can create Admins and manage all users
- **Admin**: Can create Doctors, Patients, and manage users
- **Doctor**: Medical staff with specialized profiles
- **Patient**: Patients with medical profiles

### 2. **User Management Capabilities**
- ✅ Create Admin (SuperAdmin only)
- ✅ Create Doctor (Admin/SuperAdmin)
- ✅ Create Patient (Admin/SuperAdmin)
- ✅ List all users with filtering and pagination
- ✅ Get user by ID
- ✅ Update user profile
- ✅ Activate/Deactivate users
- ✅ Soft delete users
- ✅ Unique email and phone number validation
- ✅ Password hashing with bcrypt

### 3. **Database Schema Updates**
- Enhanced User table with soft delete support
- DoctorProfile table for doctor-specific data
- PatientProfile table for patient-specific data
- Unique constraints on email and phone numbers
- Audit trail with createdBy field

## Setup Instructions

### Step 1: Update Database Schema

Run the Prisma migration to update the database:

```powershell
# Generate Prisma Client
prisma generate

# Create and apply migration
prisma migrate dev --name add_user_management_system

# Or if you need to reset the database (WARNING: This will delete all data)
prisma migrate reset
```

### Step 2: Seed SuperAdmin

Run the seed script to create the initial SuperAdmin:

```powershell
npm run prisma:seed
```

**Default SuperAdmin Credentials:**
- Email: `superadmin@hospital.com`
- Phone: `+1234567890`
- Password: `SuperAdmin@123`

**Default Admin Credentials:**
- Email: `admin@hospital.com`
- Phone: `+1234567891`
- Password: `Admin@123`

### Step 3: Start the Application

```powershell
npm run start:dev
```

### Step 4: Test the APIs

The API documentation is available at: `http://localhost:3000/api`

## API Endpoints

All endpoints are documented in [api-contract.md](../../api-contract.md)

### Authentication Required
All user management endpoints require Bearer token authentication.

### Available Endpoints

| Method | Endpoint | Role Required | Description |
|--------|----------|---------------|-------------|
| POST | `/api/users/admin` | SUPER_ADMIN | Create admin user |
| POST | `/api/users/doctor` | ADMIN, SUPER_ADMIN | Create doctor user |
| POST | `/api/users/patient` | ADMIN, SUPER_ADMIN | Create patient user |
| GET | `/api/users` | ADMIN, SUPER_ADMIN | List all users (with filters) |
| GET | `/api/users/:id` | ADMIN, SUPER_ADMIN | Get user by ID |
| PATCH | `/api/users/:id` | ADMIN, SUPER_ADMIN | Update user |
| PATCH | `/api/users/:id/activate` | ADMIN, SUPER_ADMIN | Activate user |
| PATCH | `/api/users/:id/deactivate` | ADMIN, SUPER_ADMIN | Deactivate user |
| DELETE | `/api/users/:id` | ADMIN, SUPER_ADMIN | Soft delete user |

## Testing with API Client

### Example 1: Create Admin (SuperAdmin only)

```http
POST http://localhost:3000/api/users/admin
Authorization: Bearer {superadmin_token}
Content-Type: application/json

{
  "email": "admin2@hospital.com",
  "password": "Admin@123",
  "firstName": "John",
  "lastName": "Admin",
  "phoneNumber": "+1234567899"
}
```

### Example 2: Create Doctor (Admin)

```http
POST http://localhost:3000/api/users/doctor
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "email": "doctor@hospital.com",
  "password": "Doctor@123",
  "firstName": "Jane",
  "lastName": "Smith",
  "phoneNumber": "+1234567898",
  "specialization": "Cardiology",
  "licenseNumber": "DOC-123456",
  "qualifications": ["MBBS", "MD"],
  "experienceYears": 5,
  "consultationFee": 500
}
```

### Example 3: Create Patient (Admin)

```http
POST http://localhost:3000/api/users/patient
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "email": "patient@example.com",
  "password": "Patient@123",
  "firstName": "Michael",
  "lastName": "Johnson",
  "phoneNumber": "+1234567897",
  "dateOfBirth": "1990-05-15",
  "gender": "MALE",
  "bloodGroup": "O_POSITIVE",
  "allergies": ["Penicillin"],
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "country": "USA",
    "postalCode": "10001"
  },
  "emergencyContact": {
    "name": "Jane Johnson",
    "relationship": "Spouse",
    "phone": "+1234567896"
  }
}
```

### Example 4: Get All Users with Filters

```http
GET http://localhost:3000/api/users?role=DOCTOR&isActive=true&page=1&limit=10
Authorization: Bearer {admin_token}
```

### Example 5: Deactivate User

```http
PATCH http://localhost:3000/api/users/{user_id}/deactivate
Authorization: Bearer {admin_token}
```

### Example 6: Soft Delete User

```http
DELETE http://localhost:3000/api/users/{user_id}
Authorization: Bearer {admin_token}
```

## Password Requirements

All passwords must meet the following criteria:
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

## Data Validation

### Email
- Must be a valid email format
- Must be unique across all users

### Phone Number
- Must be in international format (E.164)
- Must be unique across all users
- Example: `+1234567890`

### License Number (Doctors)
- Must be unique
- Required for all doctors

## Architecture

The implementation follows Domain-Driven Design (DDD) and Clean Architecture principles:

```
src/modules/users/
├── domain/                    # Business logic layer
│   ├── entities/             # Domain entities
│   │   ├── user.entity.ts
│   │   ├── doctor-profile.entity.ts
│   │   └── patient-profile.entity.ts
│   ├── repositories/         # Repository interfaces
│   │   ├── user.repository.interface.ts
│   │   ├── doctor-profile.repository.interface.ts
│   │   └── patient-profile.repository.interface.ts
│   └── exceptions/           # Domain exceptions
│       └── user.exceptions.ts
├── application/              # Application logic layer
│   ├── dtos/                # Data transfer objects
│   ├── mappers/             # Entity to DTO mappers
│   └── use-cases/           # Business use cases
│       ├── create-admin.use-case.ts
│       ├── create-doctor.use-case.ts
│       ├── create-patient.use-case.ts
│       ├── get-users.use-case.ts
│       ├── update-user.use-case.ts
│       ├── activate-user.use-case.ts
│       ├── deactivate-user.use-case.ts
│       └── delete-user.use-case.ts
├── infrastructure/           # Infrastructure layer
│   └── persistence/         # Database implementations
│       ├── user.repository.ts
│       ├── doctor-profile.repository.ts
│       ├── patient-profile.repository.ts
│       ├── user-orm.entity.ts
│       └── user-orm.mapper.ts
├── presentation/            # Presentation layer
│   └── http/               # HTTP controllers
│       ├── users.controller.ts
│       ├── guards/
│       │   └── roles.guard.ts
│       └── decorators/
│           ├── roles.decorator.ts
│           └── current-user.decorator.ts
└── users.module.ts         # Module configuration
```

## Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt with salt rounds of 10
2. **Role-Based Access Control**: Endpoints are protected by role guards
3. **Soft Delete**: Users are never permanently deleted, maintaining audit trail
4. **Unique Constraints**: Email and phone numbers are enforced to be unique
5. **Input Validation**: All inputs are validated using class-validator

## Troubleshooting

### PowerShell Execution Policy Error

If you encounter execution policy errors, run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Database Connection Issues

Ensure your `.env` file has the correct database URL:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/hospital_db?schema=public"
```

### Migration Errors

If you need to reset the database:

```powershell
prisma migrate reset
```

This will:
1. Drop the database
2. Create a new database
3. Apply all migrations
4. Run seed data

## Next Steps

1. ✅ Run migrations: `prisma migrate dev`
2. ✅ Seed database: `npm run prisma:seed`
3. ✅ Start application: `npm run start:dev`
4. ✅ Test endpoints using the provided examples
5. 🔄 Integrate with authentication module for JWT tokens
6. 🔄 Add email notifications for user creation
7. 🔄 Add audit logging for user actions

## Notes

- All timestamps are in UTC
- Soft deleted users can still be queried with `includeDeleted` flag
- User IDs are UUIDs for better security
- The system maintains an audit trail with `createdBy` field
