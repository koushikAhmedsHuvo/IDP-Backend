# User Management API Contract

## Authentication APIs

### 1. Login
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "admin@hospital.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "accessToken": "jwt-token",
  "user": {
    "id": "uuid",
    "email": "admin@hospital.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "ADMIN",
    "isActive": true
  }
}
```

---

## User Management APIs (SuperAdmin & Admin)

### 2. Create Admin (SuperAdmin Only)
**Endpoint:** `POST /api/users/admin`

**Request Body:**
```json
{
  "email": "admin@hospital.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890"
}
```

**Response:**
```json
{
  "id": "uuid",
  "email": "admin@hospital.com",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890",
  "role": "ADMIN",
  "isActive": true,
  "createdAt": "2026-01-20T10:00:00Z"
}
```

---

### 3. Create Doctor (Admin Only)
**Endpoint:** `POST /api/users/doctor`

**Request Body:**
```json
{
  "email": "doctor@hospital.com",
  "password": "password123",
  "firstName": "Jane",
  "lastName": "Smith",
  "phoneNumber": "+1234567891",
  "specialization": "Cardiology",
  "licenseNumber": "DOC123456"
}
```

**Response:**
```json
{
  "id": "uuid",
  "email": "doctor@hospital.com",
  "firstName": "Jane",
  "lastName": "Smith",
  "phoneNumber": "+1234567891",
  "role": "DOCTOR",
  "isActive": true,
  "specialization": "Cardiology",
  "licenseNumber": "DOC123456",
  "createdAt": "2026-01-20T10:00:00Z"
}
```

---

### 4. Create Patient (Admin Only)
**Endpoint:** `POST /api/users/patient`

**Request Body:**
```json
{
  "email": "patient@example.com",
  "password": "password123",
  "firstName": "Michael",
  "lastName": "Johnson",
  "phoneNumber": "+1234567892",
  "dateOfBirth": "1990-05-15",
  "gender": "MALE",
  "bloodGroup": "O_POSITIVE",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "country": "USA",
    "postalCode": "10001"
  }
}
```

**Response:**
```json
{
  "id": "uuid",
  "email": "patient@example.com",
  "firstName": "Michael",
  "lastName": "Johnson",
  "phoneNumber": "+1234567892",
  "role": "PATIENT",
  "isActive": true,
  "dateOfBirth": "1990-05-15",
  "gender": "MALE",
  "bloodGroup": "O_POSITIVE",
  "createdAt": "2026-01-20T10:00:00Z"
}
```

---

### 5. Get All Users
**Endpoint:** `GET /api/users`

**Query Parameters:**
- `role`: ADMIN | DOCTOR | PATIENT (optional)
- `isActive`: true | false (optional)
- `page`: number (default: 1)
- `limit`: number (default: 10)
- `search`: string (optional, searches by name or email)

**Response:**
```json
{
  "data": [
    {
      "id": "uuid",
      "email": "user@hospital.com",
      "firstName": "John",
      "lastName": "Doe",
      "phoneNumber": "+1234567890",
      "role": "DOCTOR",
      "isActive": true,
      "createdAt": "2026-01-20T10:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

---

### 6. Get User by ID
**Endpoint:** `GET /api/users/:id`

**Response:**
```json
{
  "id": "uuid",
  "email": "user@hospital.com",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890",
  "role": "DOCTOR",
  "isActive": true,
  "createdAt": "2026-01-20T10:00:00Z",
  "updatedAt": "2026-01-20T10:00:00Z"
}
```

---

### 7. Update User
**Endpoint:** `PATCH /api/users/:id`

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890"
}
```

**Response:**
```json
{
  "id": "uuid",
  "email": "user@hospital.com",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890",
  "role": "DOCTOR",
  "isActive": true,
  "updatedAt": "2026-01-20T11:00:00Z"
}
```

---

### 8. Activate User
**Endpoint:** `PATCH /api/users/:id/activate`

**Response:**
```json
{
  "id": "uuid",
  "email": "user@hospital.com",
  "isActive": true,
  "message": "User activated successfully"
}
```

---

### 9. Deactivate User
**Endpoint:** `PATCH /api/users/:id/deactivate`

**Response:**
```json
{
  "id": "uuid",
  "email": "user@hospital.com",
  "isActive": false,
  "message": "User deactivated successfully"
}
```

---

### 10. Delete User (Soft Delete)
**Endpoint:** `DELETE /api/users/:id`

**Response:**
```json
{
  "message": "User deleted successfully",
  "deletedAt": "2026-01-20T12:00:00Z"
}
```

---

## Role Permissions Matrix

| Action | SuperAdmin | Admin | Doctor | Patient |
|--------|-----------|-------|--------|---------|
| Create Admin | ✅ | ❌ | ❌ | ❌ |
| Create Doctor | ✅ | ✅ | ❌ | ❌ |
| Create Patient | ✅ | ✅ | ❌ | ❌ |
| View All Users | ✅ | ✅ | ❌ | ❌ |
| Update User | ✅ | ✅ | ❌ | ❌ |
| Activate/Deactivate | ✅ | ✅ | ❌ | ❌ |
| Delete User | ✅ | ✅ | ❌ | ❌ |
| View Own Profile | ✅ | ✅ | ✅ | ✅ |

---

## Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Email already exists"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

### 403 Forbidden
```json
{
  "statusCode": 403,
  "message": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "User not found"
}
```
