# Quick Start Commands

## Step 1: Enable PowerShell Scripts (if needed)
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Step 2: Install Dependencies (if not already installed)
```powershell
npm install
```

## Step 3: Generate Prisma Client
```powershell
npx prisma generate
```

## Step 4: Run Database Migration
```powershell
npx prisma migrate dev --name add_user_management_system
```

## Step 5: Seed Database with SuperAdmin
```powershell
npm run prisma:seed
```

## Step 6: Start the Application
```powershell
npm run start:dev
```

## Default Credentials

### SuperAdmin
- **Email**: superadmin@hospital.com
- **Password**: SuperAdmin@123
- **Phone**: +1234567890

### Admin
- **Email**: admin@hospital.com
- **Password**: Admin@123
- **Phone**: +1234567891

## API Documentation
After starting the application, visit:
- **Swagger UI**: http://localhost:3000/api
- **API Contract**: See `api-contract.md`

## Test Example - Create Doctor (using curl)
```bash
# First, login to get token (you'll need to implement auth endpoint)
# Then create a doctor

curl -X POST http://localhost:3000/api/users/doctor \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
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
  }'
```

## Common Commands

### View Database in Prisma Studio
```powershell
npm run prisma:studio
```

### Reset Database (WARNING: Deletes all data)
```powershell
npx prisma migrate reset
```

### Run Tests
```powershell
npm run test
```

### Build for Production
```powershell
npm run build
```

### Start Production Build
```powershell
npm run start:prod
```

## Troubleshooting

### If migration fails:
```powershell
# Reset database and start fresh
npx prisma migrate reset
npm run prisma:seed
```

### If Prisma client is out of sync:
```powershell
npx prisma generate
```

### Check database connection:
```powershell
npx prisma db pull
```

## Next Steps
1. ✅ Run all commands above in order
2. ✅ Test the APIs using Swagger or Postman
3. ✅ Read `USER_MANAGEMENT_GUIDE.md` for detailed documentation
4. ✅ Review `api-contract.md` for all API endpoints
