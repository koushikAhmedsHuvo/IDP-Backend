# Hospital Management System - Setup Guide

## Quick Start

Follow these steps to get the Hospital Management System up and running:

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example environment file:
```bash
cp .env.example .env
```

Update the `.env` file with your configuration:
- Set your PostgreSQL connection string
- Update JWT secrets
- Configure other environment variables as needed

### 3. Set Up Database

Make sure PostgreSQL is running, then:

```bash
# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# (Optional) Seed the database with sample data
npm run prisma:seed
```

### 4. Start the Application

**Development mode:**
```bash
npm run start:dev
```

**Production mode:**
```bash
npm run build
npm run start:prod
```

### 5. Access the Application

- **API Base URL**: http://localhost:3000/api
- **Swagger Documentation**: http://localhost:3000/api/docs
- **Prisma Studio** (Database GUI): Run `npm run prisma:studio`

## Using Docker

### Start with Docker Compose

```bash
# Start all services (PostgreSQL + Application)
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Build and Run Manually

```bash
# Build the image
docker build -t hospital-app .

# Run the container
docker run -p 3000:3000 --env-file .env hospital-app
```

## Database Management

### Create a new migration

```bash
npm run prisma:migrate
```

### Reset the database (WARNING: Deletes all data)

```bash
npx prisma migrate reset
```

### View database with Prisma Studio

```bash
npm run prisma:studio
```

## Testing

```bash
# Run unit tests
npm run test

# Run E2E tests
npm run test:e2e

# Run tests with coverage
npm run test:cov
```

## Project Structure

```
hospital/
├── src/
│   ├── shared/           # Shared kernel
│   ├── modules/          # Business modules
│   │   ├── patients/
│   │   ├── doctors/
│   │   ├── appointments/
│   │   ├── billing/
│   │   └── ...
│   ├── config/          # Configuration
│   ├── main.ts          # Application entry point
│   └── app.module.ts    # Root module
├── prisma/
│   ├── schema.prisma    # Database schema
│   └── seed.ts          # Database seeder
├── test/                # Tests
└── ...
```

## API Examples

### Create a Patient

```bash
curl -X POST http://localhost:3000/api/patients \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1990-01-15",
    "gender": "Male",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "address": {
      "street": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "USA"
    },
    "emergencyContact": {
      "name": "Jane Doe",
      "relationship": "Spouse",
      "phone": "+1234567891"
    },
    "bloodGroup": "O+",
    "allergies": ["Penicillin"]
  }'
```

### Get All Patients

```bash
curl http://localhost:3000/api/patients?page=1&limit=10
```

### Get Patient by ID

```bash
curl http://localhost:3000/api/patients/{patient-id}
```

## Troubleshooting

### Database Connection Issues

1. Ensure PostgreSQL is running
2. Check your DATABASE_URL in `.env`
3. Verify database exists: `createdb hospital_db`

### Prisma Client Issues

```bash
# Regenerate Prisma Client
npm run prisma:generate
```

### Port Already in Use

Change the PORT in your `.env` file or stop the process using port 3000:

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill
```

## Default Credentials (After Seeding)

- **Admin**: admin@hospital.com / admin123
- **Doctor**: dr.smith@hospital.com
- **Patient**: patient@example.com

## Next Steps

1. Explore the API documentation at http://localhost:3000/api/docs
2. Implement additional modules (doctors, appointments, etc.)
3. Add authentication and authorization
4. Configure notification services
5. Set up monitoring and logging

## Support

For issues or questions, please refer to the main README.md or create an issue in the repository.
