# Weather Advisory App - Quick Start Script
# Run this to automatically set up the backend

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Weather Advisory App - Setup Script" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check Node.js
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js $nodeVersion found" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found! Please install from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Step 2: Navigate to backend
Write-Host ""
Write-Host "Navigating to backend folder..." -ForegroundColor Yellow
Set-Location -LiteralPath "D:\payal projects\weather-advisory-app\backend"
Write-Host "✅ In backend folder: $(Get-Location)" -ForegroundColor Green

# Step 3: Check if .env exists
Write-Host ""
Write-Host "Checking .env file..." -ForegroundColor Yellow
if (Test-Path ".\.env") {
    Write-Host "✅ .env file exists" -ForegroundColor Green
} else {
    Write-Host "⚠️  .env file not found. Creating from .env.example..." -ForegroundColor Yellow
    Copy-Item ".\.env.example" ".\.env"
    Write-Host "✅ .env created. Please edit it with your credentials:" -ForegroundColor Green
    Write-Host "   - MONGO_URI: Your MongoDB Atlas connection string" -ForegroundColor Cyan
    Write-Host "   - API_KEY: Your OpenWeatherMap API key" -ForegroundColor Cyan
    Write-Host ""
}

# Step 4: Install dependencies
Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ npm install failed!" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Dependencies installed" -ForegroundColor Green

# Step 5: Start server
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Complete! Starting server..." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
npm start
