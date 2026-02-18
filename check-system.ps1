Write-Host "🔍 AI Career Advisor - System Check" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

$allGood = $true

# Check Node.js
Write-Host "Checking Node.js..." -NoNewline
try {
    $nodeVersion = node --version 2>$null
    if ($nodeVersion) {
        Write-Host " ✅ Found: $nodeVersion" -ForegroundColor Green
    } else {
        Write-Host " ❌ Not found" -ForegroundColor Red
        Write-Host "   Install from: https://nodejs.org/" -ForegroundColor Yellow
        $allGood = $false
    }
} catch {
    Write-Host " ❌ Not found" -ForegroundColor Red
    $allGood = $false
}

# Check npm
Write-Host "Checking npm..." -NoNewline
try {
    $npmVersion = npm --version 2>$null
    if ($npmVersion) {
        Write-Host " ✅ Found: v$npmVersion" -ForegroundColor Green
    } else {
        Write-Host " ❌ Not found" -ForegroundColor Red
        $allGood = $false
    }
} catch {
    Write-Host " ❌ Not found" -ForegroundColor Red
    $allGood = $false
}

# Check MongoDB
Write-Host "Checking MongoDB..." -NoNewline
try {
    $mongoVersion = mongod --version 2>$null | Select-String -Pattern "version" | Select-Object -First 1
    if ($mongoVersion) {
        Write-Host " ✅ Found" -ForegroundColor Green
    } else {
        Write-Host " ❌ Not found" -ForegroundColor Red
        Write-Host "   Install from: https://www.mongodb.com/try/download/community" -ForegroundColor Yellow
        $allGood = $false
    }
} catch {
    Write-Host " ❌ Not found" -ForegroundColor Red
    Write-Host "   Install from: https://www.mongodb.com/try/download/community" -ForegroundColor Yellow
    $allGood = $false
}

# Check backend folder
Write-Host ""
Write-Host "Checking project structure..." -ForegroundColor Cyan
Write-Host "Backend folder..." -NoNewline
if (Test-Path "backend") {
    Write-Host " ✅" -ForegroundColor Green
} else {
    Write-Host " ❌" -ForegroundColor Red
    $allGood = $false
}

# Check frontend folder
Write-Host "Frontend folder..." -NoNewline
if (Test-Path "frontend") {
    Write-Host " ✅" -ForegroundColor Green
} else {
    Write-Host " ❌" -ForegroundColor Red
    $allGood = $false
}

# Check backend dependencies
Write-Host ""
Write-Host "Checking backend..." -ForegroundColor Cyan
Write-Host "package.json..." -NoNewline
if (Test-Path "backend/package.json") {
    Write-Host " ✅" -ForegroundColor Green
} else {
    Write-Host " ❌" -ForegroundColor Red
    $allGood = $false
}

Write-Host "node_modules..." -NoNewline
if (Test-Path "backend/node_modules") {
    Write-Host " ✅ Installed" -ForegroundColor Green
} else {
    Write-Host " ⚠️  Not installed" -ForegroundColor Yellow
    Write-Host "   Run: cd backend && npm install" -ForegroundColor Yellow
}

Write-Host ".env file..." -NoNewline
if (Test-Path "backend/.env") {
    Write-Host " ✅" -ForegroundColor Green
} else {
    Write-Host " ⚠️  Not found" -ForegroundColor Yellow
    Write-Host "   Copy backend/.env.example to backend/.env and configure" -ForegroundColor Yellow
}

# Check frontend dependencies
Write-Host ""
Write-Host "Checking frontend..." -ForegroundColor Cyan
Write-Host "package.json..." -NoNewline
if (Test-Path "frontend/package.json") {
    Write-Host " ✅" -ForegroundColor Green
} else {
    Write-Host " ❌" -ForegroundColor Red
    $allGood = $false
}

Write-Host "node_modules..." -NoNewline
if (Test-Path "frontend/node_modules") {
    Write-Host " ✅ Installed" -ForegroundColor Green
} else {
    Write-Host " ⚠️  Not installed" -ForegroundColor Yellow
    Write-Host "   Run: cd frontend && npm install" -ForegroundColor Yellow
}

# Summary
Write-Host ""
Write-Host "=================================" -ForegroundColor Cyan
if ($allGood) {
    Write-Host "✅ All checks passed!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 Next steps:" -ForegroundColor Cyan
    Write-Host "1. Start MongoDB: mongod"
    Write-Host "2. Seed database: cd backend && node seed.js"
    Write-Host "3. Start backend: cd backend && npm run dev"
    Write-Host "4. Start frontend: cd frontend && npm run dev"
    Write-Host "5. Open: http://localhost:5173"
} else {
    Write-Host "❌ Some checks failed. Please fix the issues above." -ForegroundColor Red
}
Write-Host ""
