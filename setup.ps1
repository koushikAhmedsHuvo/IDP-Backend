#!/usr/bin/env pwsh

Write-Host "🏥 Hospital Management System - Setup Script" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "✓ Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "  Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Node.js is not installed. Please install Node.js 18 or higher." -ForegroundColor Red
    exit 1
}

# Check if PostgreSQL is installed
Write-Host "✓ Checking PostgreSQL installation..." -ForegroundColor Yellow
try {
    $pgVersion = psql --version
    Write-Host "  PostgreSQL is installed" -ForegroundColor Green
} catch {
    Write-Host "  ⚠ PostgreSQL not found in PATH. Please ensure PostgreSQL is installed and running." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📝 Setting up environment file..." -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "  ✓ Created .env file from .env.example" -ForegroundColor Green
    Write-Host "  ⚠ Please update the .env file with your configuration" -ForegroundColor Yellow
} else {
    Write-Host "  ⚠ .env file already exists, skipping..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🔧 Generating Prisma Client..." -ForegroundColor Yellow
npm run prisma:generate

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to generate Prisma Client" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📊 Running database migrations..." -ForegroundColor Yellow
$response = Read-Host "Do you want to run database migrations now? (y/n)"
if ($response -eq 'y' -or $response -eq 'Y') {
    npm run prisma:migrate
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        $seedResponse = Read-Host "Do you want to seed the database with sample data? (y/n)"
        if ($seedResponse -eq 'y' -or $seedResponse -eq 'Y') {
            npm run prisma:seed
        }
    }
} else {
    Write-Host "  ⚠ Skipping database migrations. Run 'npm run prisma:migrate' when ready." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "🎉 Setup completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  1. Update .env file with your database configuration" -ForegroundColor White
Write-Host "  2. Run 'npm run start:dev' to start the development server" -ForegroundColor White
Write-Host "  3. Visit http://localhost:3000/api/docs for API documentation" -ForegroundColor White
Write-Host ""
Write-Host "Useful commands:" -ForegroundColor Cyan
Write-Host "  npm run start:dev        - Start development server" -ForegroundColor White
Write-Host "  npm run prisma:studio    - Open Prisma Studio (Database GUI)" -ForegroundColor White
Write-Host "  npm run test             - Run tests" -ForegroundColor White
Write-Host ""
