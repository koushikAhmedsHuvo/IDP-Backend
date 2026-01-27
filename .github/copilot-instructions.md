# GitHub Copilot Instructions for Hospital Management System

## Project Context
This is a Hospital Management System built with NestJS following Domain-Driven Design (DDD) principles and Clean Architecture. The project uses PostgreSQL with Prisma ORM.

## Architecture Guidelines

### Module Structure
Each module follows a 4-layer architecture:
1. **Domain Layer**: Business logic, entities, value objects, domain services
2. **Application Layer**: Use cases, DTOs, application services
3. **Infrastructure Layer**: Database repositories, external services
4. **Presentation Layer**: Controllers, request/response DTOs

### Code Organization Rules
- **Entities**: Should extend `BaseEntity`, contain business logic
- **Value Objects**: Immutable, extend `ValueObject<T>`
- **Repositories**: Interface in domain, implementation in infrastructure
- **Use Cases**: One use case per file, implement `IUseCase<TRequest, TResponse>`
- **Controllers**: Thin layer, delegate to use cases

### Naming Conventions
- **Entities**: `Patient.entity.ts`, `Doctor.entity.ts`
- **Value Objects**: `*.vo.ts` (e.g., `email.vo.ts`)
- **Use Cases**: `*.use-case.ts` (e.g., `create-patient.use-case.ts`)
- **DTOs**: `*.dto.ts` (e.g., `create-patient.dto.ts`)
- **Controllers**: `*.controller.ts`
- **Services**: `*.service.ts`

### Best Practices
1. **Domain Purity**: Keep domain layer free from framework dependencies
2. **Dependency Injection**: Use NestJS DI container
3. **Event-Driven**: Use domain events for cross-module communication
4. **Validation**: Use class-validator for DTOs
5. **Mappers**: Separate domain entities from DTOs
6. **Error Handling**: Use custom domain exceptions

### Prisma Usage
- Use `PrismaService` for database access
- Create mappers to convert Prisma models to domain entities
- Keep Prisma code in infrastructure layer only

### Testing
- Unit tests for domain entities and services
- Integration tests for repositories
- E2E tests for controllers

## When Creating New Features
1. Start with domain entities and value objects
2. Define repository interfaces in domain layer
3. Create use cases in application layer
4. Implement repositories in infrastructure layer
5. Add controllers in presentation layer
6. Update Prisma schema if needed
7. Create DTOs for API requests/responses

## Code Style
- Use TypeScript strict mode
- Prefer composition over inheritance
- Use async/await over promises
- Follow SOLID principles
- Keep functions small and focused
