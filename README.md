# Hospital Management System

A comprehensive Hospital Management System built with NestJS following Domain-Driven Design (DDD) principles, Clean Architecture, and using PostgreSQL with Prisma ORM.

## 🏗️ Architecture

This project follows **Domain-Driven Design (DDD)** and **Clean Architecture** principles with clear separation of concerns:

```
src/
├── shared/                 # Shared Kernel (cross-module utilities)
│   ├── domain/            # Base domain entities and value objects
│   ├── application/       # Base application interfaces
│   ├── infrastructure/    # Shared infrastructure (Prisma, Event Emitter)
│   └── presentation/      # Shared presentation layer (filters, guards, etc.)
│
├── modules/               # Business modules
│   ├── patients/         # Patient management
│   ├── doctors/          # Doctor management
│   ├── appointments/     # Appointment scheduling
│   ├── billing/          # Billing and invoicing
│   ├── medical-records/  # Medical records management
│   ├── authentication/   # User authentication
│   └── notifications/    # Notification services
│
└── config/               # Application configuration
```

### Module Structure (Example: Patients)

Each module follows the same layered architecture:

```
patients/
├── domain/                    # Business logic layer
│   ├── entities/             # Domain entities
│   ├── value-objects/        # Value objects
│   ├── repositories/         # Repository interfaces
│   ├── services/             # Domain services
│   └── events/               # Domain events
│
├── application/              # Application layer
│   ├── use-cases/           # Use case implementations
│   ├── ports/               # External service interfaces
│   └── mappers/             # Domain to DTO mappers
│
├── infrastructure/           # Infrastructure layer
│   ├── persistence/         # Database implementations
│   │   └── typeorm/        # Prisma repositories
│   └── external/            # External service integrations
│
└── presentation/            # Presentation layer
    └── http/               # REST API
        ├── controllers/    # HTTP controllers
        └── dtos/          # Request/Response DTOs
```

## 🚀 Features

- **Patient Management**: Complete patient registration and management system
- **Doctor Management**: Doctor profiles with specializations and availability
- **Appointment Scheduling**: Smart appointment booking system
- **Billing & Invoicing**: Comprehensive billing with payment tracking
- **Medical Records**: Electronic medical records management
- **Authentication**: JWT-based authentication and authorization
- **Notifications**: Email and SMS notification system

## 🛠️ Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: class-validator & class-transformer
- **API Documentation**: Swagger/OpenAPI
- **Authentication**: JWT with Passport
- **Event Handling**: @nestjs/event-emitter

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## 🔧 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd hospital
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and configure your database connection:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/hospital_db?schema=public"
JWT_SECRET=your-secret-key
```

4. **Set up the database**
```bash
# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# (Optional) Open Prisma Studio
npm run prisma:studio
```

## 🏃 Running the Application

### Development mode
```bash
npm run start:dev
```

### Production mode
```bash
npm run build
npm run start:prod
```

### Using Docker
```bash
docker-compose up -d
```

The application will be available at:
- **API**: http://localhost:3000/api
- **Swagger Documentation**: http://localhost:3000/api/docs

## 📚 API Documentation

Once the application is running, access the interactive API documentation at:
```
http://localhost:3000/api/docs
```

### Example Endpoints

#### Patients
- `POST /api/patients` - Create a new patient
- `GET /api/patients` - Get all patients (paginated)
- `GET /api/patients/:id` - Get patient by ID

#### Appointments
- `POST /api/appointments` - Schedule an appointment
- `GET /api/appointments` - Get all appointments
- `PATCH /api/appointments/:id/confirm` - Confirm appointment

#### Billing
- `POST /api/billing/invoices` - Create an invoice
- `GET /api/billing/invoices/:id` - Get invoice details
- `POST /api/billing/payments` - Process a payment

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📦 Database Schema

The project uses Prisma as the ORM. Key models include:

- **Patient**: Patient information and medical history
- **Doctor**: Doctor profiles and specializations
- **Appointment**: Appointment scheduling
- **Invoice**: Billing and invoicing
- **Payment**: Payment processing
- **MedicalRecord**: Electronic medical records
- **User**: System users with role-based access

## 🔐 Authentication

The system uses JWT-based authentication with the following roles:
- **ADMIN**: Full system access
- **DOCTOR**: Medical staff access
- **NURSE**: Nursing staff access
- **RECEPTIONIST**: Patient and appointment management
- **ACCOUNTANT**: Billing and financial access

## 🏗️ Development Principles

### Domain-Driven Design (DDD)
- **Entities**: Objects with identity and lifecycle
- **Value Objects**: Immutable objects defined by their attributes
- **Aggregates**: Cluster of entities and value objects
- **Repositories**: Abstraction for data persistence
- **Domain Services**: Business logic that doesn't belong to entities
- **Domain Events**: Events that domain experts care about

### Clean Architecture
- **Independence of Frameworks**: Business rules don't depend on frameworks
- **Testability**: Business rules can be tested without external dependencies
- **Independence of UI**: UI can change without changing business rules
- **Independence of Database**: Business rules don't depend on the database

## 📝 Project Scripts

```bash
npm run build          # Build the project
npm run start          # Start the application
npm run start:dev      # Start in watch mode
npm run start:prod     # Start in production mode
npm run lint           # Run ESLint
npm run format         # Format code with Prettier
npm run prisma:generate # Generate Prisma Client
npm run prisma:migrate  # Run database migrations
npm run prisma:studio   # Open Prisma Studio
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

Your Name - Initial work

## 🙏 Acknowledgments

- NestJS Documentation
- Domain-Driven Design by Eric Evans
- Clean Architecture by Robert C. Martin
- Prisma Documentation

---

For more information or support, please contact [your-email@example.com]
