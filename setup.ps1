Write-Host "🚀 AI Career Advisor - Auto Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$ErrorActionPreference = "Stop"

# Function to check if command exists
function Test-Command($cmdname) {
    return [bool](Get-Command -Name $cmdname -ErrorAction SilentlyContinue)
}

# Check prerequisites
Write-Host "📋 Checking prerequisites..." -ForegroundColor Yellow
Write-Host ""

$canProceed = $true

if (!(Test-Command node)) {
    Write-Host "❌ Node.js not found. Please install from https://nodejs.org/" -ForegroundColor Red
    $canProceed = $false
}

if (!(Test-Command npm)) {
    Write-Host "❌ npm not found. Please install Node.js" -ForegroundColor Red
    $canProceed = $false
}

if (!(Test-Command mongod)) {
    Write-Host "❌ MongoDB not found. Please install from https://www.mongodb.com/" -ForegroundColor Red
    $canProceed = $false
}

if (!$canProceed) {
    Write-Host ""
    Write-Host "⚠️  Please install missing prerequisites and run this script again." -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ All prerequisites found!" -ForegroundColor Green
Write-Host ""

# Setup backend
Write-Host "📦 Setting up backend..." -ForegroundColor Cyan
Set-Location backend

Write-Host "Installing dependencies..." -NoNewline
npm install --silent
Write-Host " ✅" -ForegroundColor Green

# Check if .env exists
if (!(Test-Path ".env")) {
    Write-Host "Creating .env file..." -NoNewline
    Copy-Item ".env.example" ".env"
    Write-Host " ✅" -ForegroundColor Green
    Write-Host "⚠️  Please update backend/.env with your configuration" -ForegroundColor Yellow
}

Set-Location ..

# Setup frontend
Write-Host ""
Write-Host "📦 Setting up frontend..." -ForegroundColor Cyan
Set-Location frontend

Write-Host "Installing dependencies..." -NoNewline
npm install --silent
Write-Host " ✅" -ForegroundColor Green

Set-Location ..

# Instructions
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "🎯 Next Steps:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1️⃣  Start MongoDB:" -ForegroundColor Yellow
Write-Host "   mongod" -ForegroundColor White
Write-Host ""
Write-Host "2️⃣  Seed the database (in a new terminal):" -ForegroundColor Yellow
Write-Host "   cd backend" -ForegroundColor White
Write-Host "   node seed.js" -ForegroundColor White
Write-Host ""
Write-Host "3️⃣  Start backend server (in the same terminal):" -ForegroundColor Yellow
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "4️⃣  Start frontend (in a new terminal):" -ForegroundColor Yellow
Write-Host "   cd frontend" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "5️⃣  Open your browser:" -ForegroundColor Yellow
Write-Host "   http://localhost:5173" -ForegroundColor White
Write-Host ""
Write-Host "🔑 Test Accounts (after seeding):" -ForegroundColor Cyan
Write-Host "   Employer: employer@jobportal.com / employer123" -ForegroundColor White
Write-Host "   Admin: admin@jobportal.com / admin123" -ForegroundColor White
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Cyan
Write-Host "   README.md - Full documentation" -ForegroundColor White
Write-Host "   QUICKSTART.md - Quick start guide" -ForegroundColor White
Write-Host "   SUMMARY.md - Implementation overview" -ForegroundColor White
Write-Host ""
Write-Host "Happy coding! 🎉" -ForegroundColor Green
Write-Host ""
