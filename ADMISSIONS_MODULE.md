# Patient Admission Management Module

## Overview
The Patient Admission Management module handles the complete lifecycle of patient admissions in the hospital. It provides functionality to register new patients, manage their admission records, and track patient information.

## Features
- ✅ Create new patient admission
- ✅ View admission details by ID
- ✅ List all admissions
- ✅ Update admission information
- ✅ Delete admission records
- ✅ Unique registration number validation
- ✅ Duplicate mobile number prevention
- ✅ Role-based access control
- ✅ Complete Swagger documentation
- ✅ NID (National ID) image management

## Architecture

The module follows Clean Architecture and Domain-Driven Design principles:

```
admissions/
├── domain/
│   ├── entities/
│   │   └── admission.entity.ts          # Admission domain entity
│   ├── value-objects/
│   │   ├── admission-id.vo.ts           # Admission ID value object
│   │   ├── registration-number.vo.ts    # Registration number
│   │   └── sex.vo.ts                    # Sex enum
│   └── repositories/
│       └── admission.repository.interface.ts
├── application/
│   ├── dtos/
│   │   ├── create-admission.dto.ts
│   │   ├── update-admission.dto.ts
│   │   └── admission-response.dto.ts
│   ├── use-cases/
│   │   ├── create-admission.use-case.ts
│   │   ├── get-admission.use-case.ts
│   │   ├── get-all-admissions.use-case.ts
│   │   ├── update-admission.use-case.ts
│   │   └── delete-admission.use-case.ts
│   └── mappers/
│       └── admission.mapper.ts
├── infrastructure/
│   └── persistence/
│       ├── admission.repository.ts
│       └── admission.mapper.ts
└── presentation/
    └── http/
        └── admissions.controller.ts
```

## Database Schema

```sql
CREATE TABLE admissions (
  patient_id          VARCHAR PRIMARY KEY,
  registration_number VARCHAR UNIQUE NOT NULL,
  admission_date      TIMESTAMP NOT NULL,
  patient_name        VARCHAR NOT NULL,
  age                 INTEGER NOT NULL,
  date_of_birth       TIMESTAMP NOT NULL,
  sex                 Sex NOT NULL,
  address             JSONB NOT NULL,
  mobile              VARCHAR UNIQUE NOT NULL,
  nid_number          VARCHAR,
  nid_image_front     VARCHAR,
  nid_image_back      VARCHAR,
  created_at          TIMESTAMP DEFAULT NOW(),
  updated_at          TIMESTAMP DEFAULT NOW()
);

CREATE TYPE Sex AS ENUM ('MALE', 'FEMALE', 'OTHER');
```

## API Endpoints

### 1. Create Admission
```http
POST /api/admissions
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body:**
```json
{
  "registrationNumber": "REG-2026-0001",
  "admissionDate": "2026-01-26T10:00:00Z",
  "patientName": "John Doe",
  "age": 35,
  "dateOfBirth": "1990-01-15",
  "sex": "MALE",
  "address": {
    "street": "123 Main Street",
    "city": "Dhaka",
    "state": "Dhaka",
    "zipCode": "1207",
    "country": "Bangladesh"
  },
  "mobile": "+8801712345678",
  "nidNumber": "1234567890123",
  "nidImageFront": "/uploads/nid-front.jpg",
  "nidImageBack": "/uploads/nid-back.jpg"
}
```

**Response (201):**
```json
{
  "admissionId": "uuid-here",
  "message": "Admission created successfully"
}
```

**Permissions:** Admin, Super Admin, Ward Boy

### 2. Get Admission by ID
```http
GET /api/admissions/:id
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "id": "uuid-here",
  "registrationNumber": "REG-2026-0001",
  "admissionDate": "2026-01-26T10:00:00Z",
  "patientName": "John Doe",
  "age": 35,
  "dateOfBirth": "1990-01-15",
  "sex": "MALE",
  "address": {
    "street": "123 Main Street",
    "city": "Dhaka",
    "state": "Dhaka",
    "zipCode": "1207",
    "country": "Bangladesh"
  },
  "mobile": "+8801712345678",
  "nidNumber": "1234567890123",
  "nidImageFront": "/uploads/nid-front.jpg",
  "nidImageBack": "/uploads/nid-back.jpg",
  "createdAt": "2026-01-26T10:00:00Z",
  "updatedAt": "2026-01-26T10:00:00Z"
}
```

**Permissions:** Admin, Super Admin, Ward Boy, Doctor

### 3. Get All Admissions
```http
GET /api/admissions
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "data": [
    {
      "id": "uuid-here",
      "registrationNumber": "REG-2026-0001",
      "patientName": "John Doe",
      ...
    }
  ],
  "total": 10
}
```

**Permissions:** Admin, Super Admin, Ward Boy, Doctor

### 4. Update Admission
```http
PUT /api/admissions/:id
Authorization: Bearer {token}
Content-Type: application/json
```

**Request Body (all fields optional):**
```json
{
  "patientName": "John Doe Updated",
  "mobile": "+8801712345679",
  "address": {
    "street": "456 New Street",
    "city": "Dhaka",
    "state": "Dhaka",
    "zipCode": "1208",
    "country": "Bangladesh"
  }
}
```

**Permissions:** Admin, Super Admin, Ward Boy

### 5. Delete Admission
```http
DELETE /api/admissions/:id
Authorization: Bearer {token}
```

**Response:** 204 No Content

**Permissions:** Admin, Super Admin only

## Domain Model

### Admission Entity
**Properties:**
- `id`: AdmissionId (UUID)
- `registrationNumber`: RegistrationNumber (unique)
- `admissionDate`: Date
- `patientName`: string
- `age`: number (0-150)
- `dateOfBirth`: Date
- `sex`: Sex (MALE, FEMALE, OTHER)
- `address`: Address value object
- `mobile`: Phone (unique)
- `nidNumber`: string (optional)
- `nidImageFront`: string (optional)
- `nidImageBack`: string (optional)

### Value Objects

#### RegistrationNumber
- Unique identifier for each admission
- Format validation
- Immutable

#### Sex
- Enum: MALE, FEMALE, OTHER
- Type-safe validation

#### Address
- `street`: string
- `city`: string
- `state`: string
- `zipCode`: string
- `country`: string

## Business Rules

1. **Unique Registration Number**: Each admission must have a unique registration number
2. **Unique Mobile Number**: Mobile numbers cannot be duplicated across admissions
3. **Age Validation**: Age must be between 0 and 150
4. **Date Consistency**: Date of birth must be consistent with age
5. **Required Fields**: Registration number, admission date, patient name, age, DOB, sex, address, and mobile are required
6. **NID Optional**: National ID information is optional
7. **Role-Based Access**:
   - Create/Update: Admin, Super Admin, Ward Boy
   - Read: Admin, Super Admin, Ward Boy, Doctor
   - Delete: Admin, Super Admin only

## Validation Rules

### Registration Number
- Required
- Must be unique
- String format

### Mobile Number
- Required
- Must be unique
- Valid phone format (handled by Phone value object)

### Patient Name
- Required
- Non-empty string

### Age
- Required
- Integer
- Minimum: 0
- Maximum: 150

### Sex
- Required
- Must be one of: MALE, FEMALE, OTHER

### Address
- Required
- All sub-fields (street, city, state, zipCode, country) are required

### Date of Birth
- Required
- Valid ISO date string

### Admission Date
- Required
- Valid ISO date string

## Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": ["age must not be greater than 150", "sex must be one of: MALE, FEMALE, OTHER"],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Admission not found",
  "error": "Not Found"
}
```

### 409 Conflict
```json
{
  "statusCode": 409,
  "message": "Registration number already exists",
  "error": "Conflict"
}
```

### 401 Unauthorized
```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

### 403 Forbidden
```json
{
  "statusCode": 403,
  "message": "Forbidden resource",
  "error": "Forbidden"
}
```

## Usage Examples

### TypeScript
```typescript
// Create admission
const admission = await createAdmissionUseCase.execute({
  registrationNumber: 'REG-2026-0001',
  admissionDate: new Date('2026-01-26T10:00:00Z'),
  patientName: 'John Doe',
  age: 35,
  dateOfBirth: new Date('1990-01-15'),
  sex: 'MALE',
  address: {
    street: '123 Main St',
    city: 'Dhaka',
    state: 'Dhaka',
    zipCode: '1207',
    country: 'Bangladesh'
  },
  mobile: '+8801712345678'
});

// Get admission
const admission = await getAdmissionUseCase.execute({
  admissionId: 'uuid-here'
});

// Update admission
const updated = await updateAdmissionUseCase.execute({
  admissionId: 'uuid-here',
  patientName: 'John Doe Updated',
  mobile: '+8801712345679'
});
```

## Testing

API tests are available in: `api-tests-admissions.http`

### Test Scenarios Covered:
1. ✅ Create admission with complete data
2. ✅ Create admission with minimal data (optional fields)
3. ✅ Get admission by ID
4. ✅ Get all admissions
5. ✅ Update admission
6. ✅ Delete admission
7. ✅ Duplicate registration number (should fail)
8. ✅ Duplicate mobile number (should fail)
9. ✅ Invalid sex value (should fail)
10. ✅ Invalid age (should fail)
11. ✅ Missing required fields (should fail)

## Security

- **Authentication Required**: All endpoints require JWT authentication
- **Role-Based Authorization**: Different roles have different access levels
- **Data Validation**: Comprehensive input validation on all fields
- **Unique Constraints**: Database-level uniqueness for registration number and mobile

## Integration Points

The admissions module integrates with:
- **Users Module**: For authentication and role checking
- **Upload Module**: For NID image uploads
- **Shared Infrastructure**: For database access (PrismaService)

## Swagger Documentation

Full API documentation is available at:
```
http://localhost:3000/api/docs
```

The Swagger UI includes:
- Complete endpoint documentation
- Request/response schemas
- Example values
- Authentication requirements
- Role permissions
- Error responses

## Future Enhancements

Consider adding:
- **Pagination** for listing admissions
- **Search/Filter** by patient name, registration number, date range
- **Admission Status** (e.g., ACTIVE, DISCHARGED, TRANSFERRED)
- **Bed Assignment** integration
- **Department Assignment**
- **Admission History** tracking
- **Discharge Functionality**
- **Export to PDF** for admission forms
- **Bulk Import** from CSV/Excel
- **Admission Reports** and analytics
