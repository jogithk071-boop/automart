# 🚗 AutoMart Complete Setup & Usage Guide

## ✅ Current Status

- **Backend**: Running on http://localhost:5000
- **Frontend**: http://localhost:5500/index.html  
- **Database**: MySQL (automart)
- **API Tester**: http://localhost:5500/test-api.html

---

## 🗄️ MySQL Database Setup

### Connection Details
```
Host: localhost
Port: 3306
User: root
Password: 2006
Database: automart
```

### Connect to MySQL
```bash
mysql -u root -p2006
USE automart;
SHOW TABLES;
```

### View Data
```sql
-- View all users
SELECT * FROM users;

-- View all cars
SELECT * FROM cars;

-- View table structure
DESCRIBE users;
DESCRIBE cars;
```

### Sample Data Structure

**users table:**
- id (INT, Primary Key)
- name (VARCHAR)
- email (VARCHAR, Unique)
- password (VARCHAR, hashed)
- phone (VARCHAR)
- userType (VARCHAR: 'buyer' or 'seller')
- verified (BOOLEAN)
- createdAt, updatedAt (TIMESTAMP)

**cars table:**
- id (INT, Primary Key)
- title (VARCHAR)
- description (TEXT)
- price (INT)
- year (INT)
- mileage (INT)
- location (VARCHAR)
- condition (VARCHAR: 'Excellent', 'Good', 'Fair', 'Poor')
- sellerId (INT - user ID of seller)
- images (TEXT - JSON array of image URLs)
- createdAt, updatedAt (TIMESTAMP)

---

## 🧪 Testing the API

### Option 1: Using the Web Tester
Go to: http://localhost:5500/test-api.html

This provides a visual interface to:
- Register new users
- Login
- Get current user
- View all cars
- Create car listings

### Option 2: Using PowerShell

**Register a New User:**
```powershell
$body = @{
    name = 'John Doe'
    email = 'john@example.com'
    password = 'test123'
    confirmPassword = 'test123'
    phone = '1234567890'
    userType = 'buyer'
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri 'http://localhost:5000/api/auth/register' `
  -Method Post `
  -ContentType 'application/json' `
  -Body $body

$response
$token = $response.token
```

**Login:**
```powershell
$login = @{
    email = 'john@example.com'
    password = 'test123'
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri 'http://localhost:5000/api/auth/login' `
  -Method Post `
  -ContentType 'application/json' `
  -Body $login

$response
$token = $response.token
```

**Get Current User:**
```powershell
$headers = @{ 'Authorization' = "Bearer $token" }

Invoke-RestMethod -Uri 'http://localhost:5000/api/auth/me' `
  -Headers $headers
```

**Get All Cars:**
```powershell
Invoke-RestMethod -Uri 'http://localhost:5000/api/cars'
```

**Search Cars:**
```powershell
Invoke-RestMethod -Uri 'http://localhost:5000/api/cars?search=Honda'
```

**Create Car (Seller Only):**
```powershell
$headers = @{ 'Authorization' = "Bearer $token" }

$carBody = @{
    title = '2020 Honda Civic'
    description = 'Great condition, new tires'
    price = 15000
    year = 2020
    mileage = 50000
    location = 'New York, NY'
    condition = 'Excellent'
} | ConvertTo-Json

Invoke-RestMethod -Uri 'http://localhost:5000/api/cars' `
  -Method Post `
  -ContentType 'application/json' `
  -Headers $headers `
  -Body $carBody
```

---

## 🖼️ Image Upload

Currently, images are placeholders. To enable image uploads:

1. **Frontend sends:** Multipart form data with image files
2. **Backend saves to:** `backend/uploads/[filename]`
3. **Access via:** `http://localhost:5000/uploads/[filename]`

Uploads folder is already created at: `backend/uploads/`

---

## 🌐 Frontend Usage

### Sign Up (Register)
1. Go to: http://localhost:5500/index.html
2. Click "Sign Up"
3. Fill in:
   - Full Name
   - Phone Number
   - Email
   - Password (must match confirmation)
   - Choose: Buy Cars or Sell Cars
4. Click "Create Account"
5. Should auto-login and redirect to marketplace

### Login
1. Click "Login" (if not signed up yet)
2. Enter email and password
3. Click "Login"
4. Should be redirected to marketplace

### Browse Marketplace
1. View all cars on the marketplace
2. Search for cars by title, model, or location
3. View car details

### Sell Cars (Seller Account Only)
1. Must have a "Sell Cars" account type
2. Click "Sell Car" button (appears if seller)
3. Fill in car details:
   - Title (e.g., "2020 Honda Civic")
   - Price
   - Year
   - Mileage
   - Location
   - Condition
   - Description (optional)
4. Click "Create Listing"
5. Car appears in marketplace

---

## 🔄 Backend API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)
- `GET /api/auth/logout` - Logout

### Cars
- `GET /api/cars` - Get all cars
- `GET /api/cars?search=keyword` - Search cars
- `GET /api/cars/:id` - Get specific car
- `POST /api/cars` - Create car (seller only)
- `PUT /api/cars/:id` - Update car (owner only)
- `DELETE /api/cars/:id` - Delete car (owner only)
- `POST /api/cars/:id/favorite` - Toggle favorite

### Health Check
- `GET /api/health` - Check server status

---

## 🚀 Starting the Application

### Start Backend
```powershell
cd backend
npm run dev
```

Backend will start on: http://localhost:5000

### View Frontend
Open in browser: http://localhost:5500/index.html

---

## 🐛 Troubleshooting

### Backend not responding
- Check if port 5000 is in use
- Check if MySQL is running
- Verify MySQL credentials (root / 2006)

### MySQL connection error
```powershell
mysql -u root -p2006 -e "SELECT 1"
```

### Database error
Reset database:
```bash
mysql -u root -p2006 -e "DROP DATABASE automart; CREATE DATABASE automart;"
```

### Clear all data
```bash
# Login to MySQL
mysql -u root -p2006

USE automart;
DELETE FROM cars;
DELETE FROM users;
```

---

## 📋 File Structure

```
selling car/
├── index.html              (Main frontend)
├── test-api.html          (API tester)
├── backend/
│   ├── server-mysql.js    (Express server)
│   ├── database.js        (Sequelize models)
│   ├── package.json
│   ├── .env
│   ├── uploads/           (Car images)
│   ├── routes/
│   │   ├── authRoutes-mysql.js
│   │   └── carRoutes-mysql.js
│   ├── controllers/
│   │   ├── authController-mysql.js
│   │   └── carController-mysql.js
│   └── middleware/
│       ├── auth-simple.js (JWT verification)
│       └── upload.js      (File upload config)
```

---

## ✅ Working Features

- ✅ User Registration
- ✅ User Login  
- ✅ Account Types (Buyer/Seller)
- ✅ Car CRUD operations
- ✅ Search & Filter cars
- ✅ MySQL database
- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ CORS enabled
- ✅ Responsive UI
- ✅ Seller dashboard

---

## 📝 Notes

- JWT tokens expire in 7 days
- Passwords are hashed with bcrypt (10 salt rounds)
- All timestamps in UTC
- Images stored in `backend/uploads/`
- Frontend uses React 18 via CDN
- Tailwind CSS for styling
- Database auto-syncs on server start
