# Development Guide

## Getting Started with Development

This guide will help you understand the development workflow and best practices for this project.

## Code Organization

### Domain Layer
The domain layer contains the core business logic:

```typescript
// Example: Creating a domain entity
export class Patient extends BaseEntity {
  private props: PatientProps;

  public static create(props: Omit<PatientProps, 'id'>): Patient {
    // Business validation
    // Domain events
    return new Patient({ ...props, id: PatientId.create() });
  }

  // Business methods
  public updateContactInfo(email: Email, phone: Phone): void {
    this.props.email = email;
    this.props.phone = phone;
    this.touch();
  }
}
```

### Value Objects
Always use value objects for concepts with business rules:

```typescript
// Example: Email value object with validation
export class Email extends ValueObject<EmailProps> {
  public static create(email: string): Email {
    if (!this.isValid(email)) {
      throw new Error('Invalid email format');
    }
    return new Email({ value: email.toLowerCase().trim() });
  }
}
```

### Use Cases
One use case per business operation:

```typescript
@Injectable()
export class CreatePatientUseCase implements IUseCase<CreatePatientDto, Patient> {
  async execute(request: CreatePatientDto): Promise<Patient> {
    // 1. Validate business rules
    // 2. Create domain entities
    // 3. Save to repository
    // 4. Emit domain events
    // 5. Return result
  }
}
```

## Adding a New Feature

### Example: Adding "Update Patient" Feature

#### 1. Create the Use Case DTO
```typescript
// src/modules/patients/application/use-cases/update-patient/update-patient.dto.ts
export class UpdatePatientDto {
  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  // ... other fields
}
```

#### 2. Implement the Use Case
```typescript
// src/modules/patients/application/use-cases/update-patient/update-patient.use-case.ts
@Injectable()
export class UpdatePatientUseCase implements IUseCase<UpdatePatientDto, Patient> {
  constructor(
    private readonly patientRepository: IPatientRepository,
  ) {}

  async execute(id: string, request: UpdatePatientDto): Promise<Patient> {
    const patient = await this.patientRepository.findById(id);
    
    if (!patient) {
      throw new EntityNotFoundException('Patient', id);
    }

    // Apply updates
    if (request.firstName && request.lastName) {
      // Update logic using domain methods
    }

    return await this.patientRepository.update(patient);
  }
}
```

#### 3. Add Controller Endpoint
```typescript
// src/modules/patients/presentation/http/controllers/patient.controller.ts
@Patch(':id')
@ApiOperation({ summary: 'Update patient' })
async update(
  @Param('id') id: string,
  @Body() updateDto: UpdatePatientRequestDto
): Promise<PatientResponseDto> {
  const patient = await this.updatePatientUseCase.execute(id, updateDto);
  return PatientMapper.toDTO(patient);
}
```

#### 4. Register in Module
```typescript
// src/modules/patients/patients.module.ts
@Module({
  providers: [
    // ... other providers
    UpdatePatientUseCase,
  ],
})
export class PatientsModule {}
```

## Working with Prisma

### Adding a New Field to Database

1. **Update Prisma Schema**
```prisma
model Patient {
  // ... existing fields
  medicalHistory String?  // New field
}
```

2. **Create Migration**
```bash
npm run prisma:migrate
```

3. **Update Domain Entity**
```typescript
export interface PatientProps {
  // ... existing props
  medicalHistory?: string;
}
```

4. **Update Mappers**
```typescript
// ORM Mapper
static toDomain(prismaPatient: PrismaPatient): Patient {
  return Patient.reconstitute({
    // ... existing mappings
    medicalHistory: prismaPatient.medicalHistory,
  });
}
```

## Testing

### Unit Testing Domain Entities
```typescript
describe('Patient Entity', () => {
  it('should create a valid patient', () => {
    const patient = Patient.create({
      firstName: 'John',
      lastName: 'Doe',
      // ... other required fields
    });

    expect(patient.fullName).toBe('John Doe');
  });

  it('should calculate age correctly', () => {
    const patient = Patient.create({
      dateOfBirth: new Date('1990-01-01'),
      // ... other required fields
    });

    expect(patient.age).toBeGreaterThan(30);
  });
});
```

### Integration Testing Repositories
```typescript
describe('PatientRepository', () => {
  let repository: PatientRepository;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [PatientRepository, PrismaService],
    }).compile();

    repository = module.get<PatientRepository>(PatientRepository);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should save and retrieve a patient', async () => {
    const patient = Patient.create({ /* ... */ });
    const saved = await repository.save(patient);
    const retrieved = await repository.findById(saved.id);

    expect(retrieved).toBeDefined();
    expect(retrieved.id).toBe(saved.id);
  });
});
```

### E2E Testing Controllers
```typescript
describe('Patient API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/api/patients (POST)', () => {
    return request(app.getHttpServer())
      .post('/api/patients')
      .send({
        firstName: 'John',
        lastName: 'Doe',
        // ... other fields
      })
      .expect(201)
      .expect((res) => {
        expect(res.body.data.id).toBeDefined();
      });
  });
});
```

## Domain Events

### Publishing Events
```typescript
// In use case
const event = new PatientCreatedEvent({
  patientId: patient.id,
  email: patient.email.value,
});
await this.eventEmitter.emit(event);
```

### Subscribing to Events
```typescript
@Injectable()
export class NotificationService {
  @OnEvent('patient.created')
  async handlePatientCreated(event: PatientCreatedEvent) {
    // Send welcome email
    await this.emailService.sendWelcome(event.payload.email);
  }
}
```

## Error Handling

### Domain Exceptions
```typescript
// Throw in domain layer
throw new ValidationException('Patient age cannot be negative');
throw new EntityNotFoundException('Patient', id);
throw new BusinessRuleViolationException('Cannot schedule appointment in the past');
```

### Exception Filters
Exception filters automatically convert domain exceptions to HTTP responses.

## Best Practices

### 1. Keep Domain Pure
❌ Don't do this:
```typescript
export class Patient {
  constructor(private prisma: PrismaService) {} // Framework dependency!
}
```

✅ Do this:
```typescript
export class Patient extends BaseEntity {
  // Pure domain logic, no dependencies
}
```

### 2. Use Value Objects
❌ Don't do this:
```typescript
interface PatientProps {
  email: string; // Just a string
}
```

✅ Do this:
```typescript
interface PatientProps {
  email: Email; // Value object with validation
}
```

### 3. Thin Controllers
❌ Don't do this:
```typescript
@Controller('patients')
export class PatientController {
  async create(@Body() dto: CreatePatientDto) {
    // Business logic in controller!
    const patient = new Patient();
    // ... complex logic
  }
}
```

✅ Do this:
```typescript
@Controller('patients')
export class PatientController {
  constructor(private readonly createPatientUseCase: CreatePatientUseCase) {}

  async create(@Body() dto: CreatePatientDto) {
    return await this.createPatientUseCase.execute(dto); // Delegate to use case
  }
}
```

### 4. Use Mappers
Always separate domain entities from DTOs:
```typescript
// Mapper handles conversion
const dto = PatientMapper.toDTO(patient);
const domain = PatientMapper.toDomain(ormEntity);
```

## Debugging

### Enable Debug Logging
```env
LOG_LEVEL=debug
```

### Prisma Query Logging
```typescript
// In prisma.service.ts
const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});
```

### VS Code Launch Configuration
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug NestJS",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "start:debug"],
      "console": "integratedTerminal"
    }
  ]
}
```

## Useful Commands

```bash
# Development
npm run start:dev          # Start with watch mode
npm run start:debug        # Start with debugging

# Database
npm run prisma:studio      # Database GUI
npm run prisma:migrate     # Run migrations
npm run prisma:generate    # Generate Prisma Client

# Code Quality
npm run lint               # Run ESLint
npm run format             # Format with Prettier
npm run test               # Run tests
npm run test:cov           # Test coverage

# Production
npm run build              # Build for production
npm run start:prod         # Start production server
```

## Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

## Getting Help

1. Check the README.md for project overview
2. Review SETUP.md for installation help
3. Explore API documentation at `/api/docs`
4. Look at the Patients module as a reference implementation
