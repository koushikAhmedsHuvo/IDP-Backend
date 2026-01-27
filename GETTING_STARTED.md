# 🚀 Getting Started - Hospital Management System

Welcome! This guide will help you get the Hospital Management System up and running in minutes.

## 📋 Prerequisites

Before you begin, ensure you have:

- ✅ **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- ✅ **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
- ✅ **npm** or **yarn** (comes with Node.js)
- ✅ **Git** (optional) - [Download](https://git-scm.com/)

### Verify Installation

```bash
node --version    # Should show v18.x.x or higher
npm --version     # Should show 8.x.x or higher
psql --version    # Should show PostgreSQL 14.x or higher
```

## 🏃 Quick Start (5 Minutes)

### Option 1: Automated Setup (Recommended for Windows)

```powershell
# Run the setup script
.\setup.ps1
```

The script will:
- ✅ Check prerequisites
- ✅ Install dependencies
- ✅ Create .env file
- ✅ Generate Prisma client
- ✅ Optionally run migrations and seed data

### Option 2: Manual Setup

#### Step 1: Install Dependencies

```bash
npm install
```

#### Step 2: Configure Environment

```bash
# Copy the example environment file
cp .env.example .env
```

Edit `.env` and update the database connection:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/hospital_db?schema=public"
```

**Format**: `postgresql://[user]:[password]@[host]:[port]/[database]?schema=public`

#### Step 3: Set Up Database

```bash
# Create the database (if it doesn't exist)
createdb hospital_db

# Generate Prisma Client
npm run prisma:generate

# Run migrations to create tables
npm run prisma:migrate

# (Optional) Seed database with sample data
npm run prisma:seed
```

#### Step 4: Start the Application

```bash
npm run start:dev
```

#### Step 5: Verify It's Working

Open your browser and visit:
- **Swagger API Docs**: http://localhost:3000/api/docs
- **API Base**: http://localhost:3000/api

You should see the Swagger documentation page!

## 🎯 Test the API

### Using Swagger UI

1. Go to http://localhost:3000/api/docs
2. Expand the "Patients" section
3. Click on "POST /api/patients"
4. Click "Try it out"
5. Use this sample data:

```json
{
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
}
```

6. Click "Execute"
7. You should see a 201 response with the created patient!

### Using cURL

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

### Using REST Client (VS Code Extension)

1. Install the "REST Client" extension in VS Code
2. Open `api-tests.http` file
3. Click "Send Request" above any request

## 🗄️ Database Management

### View Database with Prisma Studio

```bash
npm run prisma:studio
```

This opens a GUI at http://localhost:5555 where you can:
- View all tables
- Browse data
- Add/edit/delete records
- Run queries

### Common Database Commands

```bash
# Generate Prisma Client (after schema changes)
npm run prisma:generate

# Create a new migration
npm run prisma:migrate

# Reset database (WARNING: Deletes all data)
npx prisma migrate reset

# Seed database
npm run prisma:seed
```

## 🐳 Using Docker

### Start with Docker Compose

```bash
# Start PostgreSQL and the app
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop services
docker-compose down
```

### Just PostgreSQL with Docker

```bash
docker run --name hospital-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=hospital_db \
  -p 5432:5432 \
  -d postgres:16-alpine
```

Then update your `.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/hospital_db?schema=public"
```

## 📝 Development Workflow

### 1. Start Development Server

```bash
npm run start:dev
```

The server will automatically restart when you make changes!

### 2. Open Prisma Studio (Optional)

In a new terminal:
```bash
npm run prisma:studio
```

### 3. Make Changes

Edit files in `src/` directory. The server will auto-reload.

### 4. Test Your Changes

- Use Swagger UI: http://localhost:3000/api/docs
- Use REST Client: Open `api-tests.http`
- Run tests: `npm run test`

## 🎓 Learning the Codebase

### Start Here

1. **Read Documentation**
   - `README.md` - Project overview
   - `DEVELOPMENT.md` - Development guide
   - `PROJECT_SUMMARY.md` - What's been built

2. **Explore the Patients Module**
   Located at `src/modules/patients/`
   - This is a complete implementation
   - Follow the same pattern for other modules

3. **Understand the Architecture**
   ```
   patients/
   ├── domain/          # Business logic
   ├── application/     # Use cases
   ├── infrastructure/  # Database access
   └── presentation/    # API controllers
   ```

### Example: Adding a New Endpoint

To add "Update Patient":

1. Create DTO: `src/modules/patients/application/use-cases/update-patient/update-patient.dto.ts`
2. Create Use Case: `src/modules/patients/application/use-cases/update-patient/update-patient.use-case.ts`
3. Add to Controller: `src/modules/patients/presentation/http/controllers/patient.controller.ts`
4. Register in Module: `src/modules/patients/patients.module.ts`

See `DEVELOPMENT.md` for detailed examples.

## 🛠️ Useful Commands

### Development
```bash
npm run start:dev      # Start with hot reload
npm run start:debug    # Start with debugger
```

### Building
```bash
npm run build          # Build for production
npm run start:prod     # Run production build
```

### Testing
```bash
npm run test           # Run unit tests
npm run test:watch     # Run tests in watch mode
npm run test:cov       # Run tests with coverage
npm run test:e2e       # Run E2E tests
```

### Code Quality
```bash
npm run lint           # Check for linting errors
npm run format         # Format code with Prettier
```

### Database
```bash
npm run prisma:studio     # Open database GUI
npm run prisma:generate   # Generate Prisma Client
npm run prisma:migrate    # Run migrations
npm run prisma:seed       # Seed database
```

## 🐛 Troubleshooting

### Problem: "Cannot find module '@prisma/client'"

**Solution**:
```bash
npm run prisma:generate
```

### Problem: "Port 3000 is already in use"

**Solution 1**: Change port in `.env`:
```env
PORT=3001
```

**Solution 2**: Kill the process:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill
```

### Problem: "Connection refused" to PostgreSQL

**Solutions**:
1. Check if PostgreSQL is running:
   ```bash
   # Windows
   pg_isready
   
   # Linux/Mac
   sudo systemctl status postgresql
   ```

2. Verify DATABASE_URL in `.env`

3. Create database if it doesn't exist:
   ```bash
   createdb hospital_db
   ```

### Problem: Migration errors

**Solution**:
```bash
# Reset and reapply migrations
npx prisma migrate reset
npm run prisma:migrate
```

## 📚 Next Steps

✅ You're all set! Here's what you can do next:

1. **Explore the API**
   - Try all patient endpoints in Swagger
   - Create, read patients via the API

2. **Implement New Features**
   - Complete Doctors module
   - Add Appointments functionality
   - Implement Authentication

3. **Learn the Architecture**
   - Read `DEVELOPMENT.md`
   - Study the Patients module as a reference
   - Follow DDD principles

4. **Contribute**
   - Fix bugs
   - Add tests
   - Improve documentation

## 🆘 Getting Help

- **Documentation**: Check `README.md`, `SETUP.md`, `DEVELOPMENT.md`
- **API Reference**: http://localhost:3000/api/docs
- **Prisma Docs**: https://www.prisma.io/docs/
- **NestJS Docs**: https://docs.nestjs.com/

## 🎉 You're Ready!

Congratulations! Your Hospital Management System is running. Happy coding! 🚀

---

**Pro Tip**: Keep the development server running in one terminal and Prisma Studio in another for the best development experience!
