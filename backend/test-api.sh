#!/bin/bash
# Quick test script for AutoMart API

API="http://localhost:5000/api"

echo "🧪 Testing AutoMart API..."
echo ""

# Test 1: Register user
echo "1️⃣  Testing Registration..."
REGISTER=$(curl -s -X POST "$API/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "confirmPassword": "test123",
    "phone": "1234567890",
    "userType": "buyer"
  }')

echo "Response: $REGISTER"
TOKEN=$(echo $REGISTER | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo "Token: $TOKEN"
echo ""

# Test 2: Login
echo "2️⃣  Testing Login..."
LOGIN=$(curl -s -X POST "$API/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123"
  }')

echo "Response: $LOGIN"
echo ""

# Test 3: Get cars
echo "3️⃣  Testing Get All Cars..."
CARS=$(curl -s -X GET "$API/cars")
echo "Response: $CARS"
echo ""

echo "✅ Tests completed!"
