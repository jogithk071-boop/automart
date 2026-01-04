# PowerShell test script for AutoMart API

$API = "http://localhost:5000/api"

Write-Host "🧪 Testing AutoMart API..." -ForegroundColor Cyan
Write-Host ""

# Test 1: Register user
Write-Host "1️⃣  Testing Registration..." -ForegroundColor Yellow
$registerBody = @{
    name = "Test User"
    email = "test@example.com"
    password = "test123"
    confirmPassword = "test123"
    phone = "1234567890"
    userType = "buyer"
} | ConvertTo-Json

$registerResponse = Invoke-RestMethod -Uri "$API/auth/register" -Method Post -ContentType "application/json" -Body $registerBody
Write-Host "Response: " -ForegroundColor Green
$registerResponse | ConvertTo-Json
$token = $registerResponse.token
Write-Host ""

# Test 2: Login
Write-Host "2️⃣  Testing Login..." -ForegroundColor Yellow
$loginBody = @{
    email = "test@example.com"
    password = "test123"
} | ConvertTo-Json

$loginResponse = Invoke-RestMethod -Uri "$API/auth/login" -Method Post -ContentType "application/json" -Body $loginBody
Write-Host "Response: " -ForegroundColor Green
$loginResponse | ConvertTo-Json
Write-Host ""

# Test 3: Get current user
Write-Host "3️⃣  Testing Get Current User..." -ForegroundColor Yellow
$headers = @{
    "Authorization" = "Bearer $token"
}
$meResponse = Invoke-RestMethod -Uri "$API/auth/me" -Method Get -Headers $headers
Write-Host "Response: " -ForegroundColor Green
$meResponse | ConvertTo-Json
Write-Host ""

# Test 4: Get all cars
Write-Host "4️⃣  Testing Get All Cars..." -ForegroundColor Yellow
$carsResponse = Invoke-RestMethod -Uri "$API/cars" -Method Get
Write-Host "Response: " -ForegroundColor Green
$carsResponse | ConvertTo-Json
Write-Host ""

Write-Host "✅ Tests completed!" -ForegroundColor Green
