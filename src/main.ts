import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from '@shared/presentation/filters/http-exception.filter';
import { DomainExceptionFilter } from '@shared/presentation/filters/domain-exception.filter';
import { LoggingInterceptor } from '@shared/presentation/interceptors/logging.interceptor';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('app.port') || 3000;
  const appName = configService.get<string>('app.name') || 'Hospital Management System';

  // Global prefix
  app.setGlobalPrefix('api');

  // Serve static files
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  // CORS
  app.enableCors({
    origin: configService.get<string>('app.corsOrigin'),
    credentials: true,
  });

  // Global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global filters
  app.useGlobalFilters(new HttpExceptionFilter(), new DomainExceptionFilter());

  // Global interceptors
  app.useGlobalInterceptors(new LoggingInterceptor());

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle(appName)
    .setDescription('Hospital Management System API with DDD Architecture')
    .setVersion('1.0')
    .addTag('Authentication', 'Authentication and authorization endpoints')
    .addTag('Users', 'User management endpoints')
    .addTag('Profiles', 'User profile management endpoints')
    .addTag('Admissions', 'Patient admission management endpoints')
    .addTag('Patients', 'Patient management endpoints')
    .addTag('Doctors', 'Doctor management endpoints')
    .addTag('Appointments', 'Appointment scheduling endpoints')
    .addTag('Billing', 'Billing and invoicing endpoints')
    .addTag('Medical Records', 'Medical records management endpoints')
    .addTag('Upload', 'File upload endpoints')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(port);

  logger.log(`========================================`);
  logger.log(`🚀 Application: ${appName}`);
  logger.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  logger.log(`🚪 Server Port: ${port}`);
  logger.log(`📡 API Base URL: http://localhost:${port}/api`);
  logger.log(`📚 Swagger Docs: http://localhost:${port}/api/docs`);
  logger.log(`========================================`);
}

bootstrap().catch((error) => {
  console.error('Application failed to start:', error);
  process.exit(1);
});
