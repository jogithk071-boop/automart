# AutoMart Backend - Complete Features

## ✅ IMPLEMENTED FEATURES

### Authentication System
- [x] User Registration (Buyer/Seller)
- [x] Login with Email & Password
- [x] Password Hashing with Bcrypt
- [x] JWT Token Generation & Validation
- [x] Protected Routes (Auth Middleware)
- [x] Role-Based Access Control (Seller/Buyer)
- [x] Logout Functionality

### User Management
- [x] User Profile View
- [x] Profile Update
- [x] Password Change
- [x] User Verification Status
- [x] Rating System
- [x] User Listings Management
- [x] User Favorites Management

### Car Listings (CRUD)
- [x] Create Car Listing (Sellers)
- [x] Read All Cars (with Filters)
- [x] Read Single Car Detail
- [x] Update Car Listing (Owner Only)
- [x] Delete Car Listing (Owner Only)
- [x] View Counter (tracks views)
- [x] Status Management (active/sold/pending)

### Image Management
- [x] Multiple Image Upload (up to 10 per car)
- [x] File Validation (Image formats only)
- [x] File Size Limit (5MB per file)
- [x] Automatic Filename Generation
- [x] Image Storage in /uploads Directory
- [x] Static File Serving (/uploads endpoint)
- [x] Image URL in Responses

### Search & Filtering
- [x] Search by Title
- [x] Search by Location
- [x] Search by Description
- [x] Filter by Body Type
- [x] Filter by Condition
- [x] Filter by Fuel Type
- [x] Filter by Price Range
- [x] Filter by Year Range
- [x] Combined Filter Support

### Favorites & Comparison
- [x] Add/Remove Favorites
- [x] Get User Favorites
- [x] Like/Unlike Cars
- [x] Sync with User Model

### Error Handling
- [x] Input Validation
- [x] Error Messages
- [x] HTTP Status Codes
- [x] Database Error Handling
- [x] File Upload Error Handling

---

## 📁 FILE STRUCTURE

### Backend Architecture

```
backend/
├── server.js
│   └── Main Express server setup
│   └── MongoDB connection
│   └── Middleware configuration
│   └── Route mounting
│
├── models/
│   ├── User.js
│   │   ├── User schema with validation
│   │   ├── Password hashing pre-save hook
│   │   ├── matchPassword method for login
│   │   └── Relationships to Car listings
│   │
│   └── Car.js
│       ├── Car schema with validation
│       ├── Auto-update timestamps
│       ├── Reference to seller
│       ├── Array fields for images and likes
│       └── Status management
│
├── routes/
│   ├── authRoutes.js
│   │   ├── POST /register
│   │   ├── POST /login
│   │   ├── GET /me
│   │   └── GET /logout
│   │
│   ├── carRoutes.js
│   │   ├── GET / (all cars)
│   │   ├── GET /:id
│   │   ├── POST / (create)
│   │   ├── PUT /:id (update)
│   │   ├── DELETE /:id
│   │   ├── POST /:id/favorite
│   │   ├── GET /user/listings
│   │   └── GET /user/favorites
│   │
│   └── userRoutes.js
│       ├── GET /:id
│       ├── PUT /:id
│       ├── PUT /password/:id
│       └── GET /sellers
│
├── controllers/
│   ├── authController.js
│   │   ├── register()
│   │   ├── login()
│   │   ├── getMe()
│   │   └── logout()
│   │
│   ├── carController.js
│   │   ├── getAllCars()
│   │   ├── getCarById()
│   │   ├── createCar()
│   │   ├── updateCar()
│   │   ├── deleteCar()
│   │   ├── toggleFavorite()
│   │   ├── getUserListings()
│   │   └── getUserFavorites()
│   │
│   └── userController.js
│       ├── getUserProfile()
│       ├── updateUserProfile()
│       ├── updatePassword()
│       └── getAllSellers()
│
├── middleware/
│   ├── auth.js
│   │   ├── protect() - JWT verification
│   │   └── authorize() - Role checking
│   │
│   └── upload.js
│       ├── Storage configuration
│       ├── File filtering
│       ├── Filename generation
│       └── Size limits
│
├── uploads/
│   └── Car images stored here
│
├── .env
│   └── Environment configuration
│
├── package.json
│   └── Dependencies
│
└── README.md
    └── Backend documentation
```

---

## 🔌 API REQUEST EXAMPLES

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123",
    "confirmPassword": "SecurePass123",
    "phone": "+1234567890",
    "userType": "seller"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

### Create Car Listing
```bash
curl -X POST http://localhost:5000/api/cars \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "title=2023 Tesla Model 3" \
  -F "description=Pristine condition electric sedan" \
  -F "price=45000" \
  -F "year=2023" \
  -F "mileage=5000" \
  -F "condition=Excellent" \
  -F "location=San Francisco, CA" \
  -F "bodyType=Sedan" \
  -F "transmission=Automatic" \
  -F "fuelType=Electric" \
  -F "color=White" \
  -F "features=Autopilot,Glass Roof,Premium Audio" \
  -F "images=@car1.jpg" \
  -F "images=@car2.jpg"
```

### Get All Cars with Filters
```bash
curl http://localhost:5000/api/cars?bodyType=Sedan&minPrice=20000&maxPrice=50000&search=tesla
```

### Get Single Car
```bash
curl http://localhost:5000/api/cars/63f7a1b2c3d4e5f6g7h8i9j0
```

### Toggle Favorite
```bash
curl -X POST http://localhost:5000/api/cars/63f7a1b2c3d4e5f6g7h8i9j0/favorite \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 📊 DATABASE RELATIONSHIPS

```
User (One) ──────┐
                 ├──→ Car (Many)
                 │
                 ├──→ Listings
                 │
                 └──→ Favorites

Car (Many) ──────→ User (One) [Seller]
         ├────────→ Users (Many) [Likes]
         └────────→ String (Many) [Images]
```

---

## 🔐 SECURITY IMPLEMENTATION

### 1. Password Security
```javascript
// Bcrypt with 10 salt rounds
const salt = await bcrypt.genSalt(10);
this.password = await bcrypt.hash(this.password, salt);
```

### 2. JWT Authentication
```javascript
// Token expires in 7 days
const token = jwt.sign(
  { id, userType },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);
```

### 3. Authorization Check
```javascript
// Only seller role can create listings
router.post('/cars', protect, authorize('seller'), createCar);
```

### 4. File Validation
```javascript
// Only image formats allowed
const allowedTypes = /jpeg|jpg|png|gif|webp/;
const allowedMimes = allowedTypes.test(file.mimetype);
```

### 5. CORS Protection
```javascript
// Only specified origin can access API
app.use(cors({
  origin: process.env.CORS_ORIGIN
}));
```

---

## 🚀 SCALABILITY IMPROVEMENTS (Future)

- [ ] Database indexing on frequently searched fields
- [ ] Redis caching for popular cars
- [ ] CDN for image delivery
- [ ] Database replication
- [ ] Load balancing
- [ ] Rate limiting
- [ ] Request throttling
- [ ] Pagination for large result sets
- [ ] Database sharding
- [ ] Microservices architecture

---

## 📝 API RESPONSE FORMATS

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "userType": "seller",
    "verified": true,
    "rating": 4.8
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "User already exists with that email"
}
```

### Cars List Response
```json
{
  "success": true,
  "count": 42,
  "cars": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "2023 Tesla Model 3",
      "price": 45000,
      "images": ["/uploads/car-1234567890.jpg"],
      "seller": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "John Doe",
        "verified": true,
        "rating": 4.8
      }
    }
  ]
}
```

---

## 🧪 TESTING CHECKLIST

- [ ] Register with valid data
- [ ] Register with duplicate email (should fail)
- [ ] Login with correct credentials
- [ ] Login with wrong password (should fail)
- [ ] Create car listing as seller
- [ ] Create car listing as buyer (should fail)
- [ ] Upload multiple images
- [ ] Upload non-image file (should fail)
- [ ] Search cars by keyword
- [ ] Filter cars by price range
- [ ] Toggle favorite
- [ ] View favorites list
- [ ] Update own listing
- [ ] Update other's listing (should fail)
- [ ] Delete own listing
- [ ] Delete other's listing (should fail)
- [ ] Get user profile
- [ ] Update user profile
- [ ] Change password

