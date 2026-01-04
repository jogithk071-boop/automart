# AutoMart - Car Selling Platform
## Complete Setup Guide

### Project Structure
```
selling car/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Car.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── carRoutes.js
│   │   └── userRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── carController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── uploads/ (stores car images)
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── README.md
├── index.html (React frontend - updated with API integration)
├── api.js (API service for frontend)
└── SETUP_GUIDE.md (this file)
```

---

## BACKEND SETUP

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Step 1: Install MongoDB

**Option A: Local MongoDB**
- Download from https://www.mongodb.com/try/download/community
- Install and run MongoDB service
- Default connection: `mongodb://localhost:27017/automart`

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/automart`)
5. Update `MONGODB_URI` in `.env` file

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

This installs:
- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **multer**: File upload handling
- **cors**: Cross-Origin Resource Sharing
- **dotenv**: Environment variables
- **nodemon**: Auto-reload during development

### Step 3: Configure Environment Variables

Edit `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/automart
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
MAX_FILE_SIZE=5242880
CORS_ORIGIN=http://localhost:3000
```

**IMPORTANT**: Change `JWT_SECRET` to something secure in production!

### Step 4: Start Backend Server

```bash
# Development (with auto-reload)
npm run dev

# OR Production
npm start
```

Server will run on `http://localhost:5000`

---

## FRONTEND SETUP

### Prerequisites
- React 18+
- Node.js & npm
- React Router (if not already installed)

### Step 1: Configure Frontend Environment

Create `.env` file in frontend root:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 2: Install Frontend Dependencies

If using Create React App:
```bash
npm install react-router-dom lucide-react tailwindcss
```

Or if building a custom setup:
```bash
npm install react react-dom
npm install -D tailwindcss postcss autoprefixer
npm install lucide-react
```

### Step 3: Update Frontend Files

1. Copy the updated `index.html` content to your main React component
2. Copy `api.js` to your project root
3. Make sure `api.js` is imported in your main component

### Step 4: Start Frontend Server

```bash
npm start
```

Frontend will run on `http://localhost:3000`

---

## COMPLETE WORKFLOW

### 1. User Registration Flow
```
1. Click "Sign Up"
2. Fill registration form (name, email, password, phone, user type)
3. Choose "Buy Cars" or "Sell Cars"
4. Backend validates and hashes password
5. JWT token created and stored in localStorage
6. User redirected to marketplace
```

### 2. User Login Flow
```
1. Click "Login"
2. Enter email and password
3. Backend verifies credentials
4. JWT token created and stored
5. User redirected to marketplace
6. Auth header automatically added to all API requests
```

### 3. Seller Creates Listing Flow
```
1. Login as seller
2. Go to "Dashboard"
3. Fill car details form
4. Upload multiple car images (up to 10)
5. FormData sent to backend with images
6. Multer processes images and saves to /uploads
7. Car document created in MongoDB with image URLs
8. Listing appears in marketplace
```

### 4. Buyer Browses Cars Flow
```
1. Login or browse as guest
2. Search by keyword or location
3. Apply filters (price, year, body type, etc.)
4. Cars filtered in real-time
5. Click car to view full details
6. Add to favorites (requires login)
7. Add to compare list (up to 3 cars)
```

### 5. Image Storage & Display
```
Backend:
- Images uploaded to: /backend/uploads/
- File naming: fieldname-timestamp-randomnumber.ext
- Only images allowed: JPEG, JPG, PNG, GIF, WebP
- Max 5MB per file

Frontend:
- Images displayed from: /uploads/filename
- Multiple images per car
- Click images to view alternatives
```

---

## API ENDPOINTS REFERENCE

### Authentication
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login user
GET    /api/auth/me            - Get current user (requires auth)
GET    /api/auth/logout        - Logout (requires auth)
```

### Cars
```
GET    /api/cars               - Get all cars (with filters)
GET    /api/cars/:id           - Get single car detail
POST   /api/cars               - Create listing (seller, requires auth, multipart/form-data)
PUT    /api/cars/:id           - Update listing (owner only, requires auth)
DELETE /api/cars/:id           - Delete listing (owner only, requires auth)
POST   /api/cars/:id/favorite  - Toggle favorite (requires auth)
GET    /api/cars/user/listings - Get user's listings (requires auth)
GET    /api/cars/user/favorites - Get user's favorites (requires auth)
```

### Users
```
GET    /api/users/:id          - Get user profile
PUT    /api/users/:id          - Update profile (requires auth)
PUT    /api/users/password/:id - Update password (requires auth)
GET    /api/users/sellers      - Get all verified sellers
```

---

## TESTING THE APPLICATION

### Using Postman/Thunder Client

**1. Register User:**
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "phone": "+1234567890",
  "userType": "buyer"
}
```

**2. Login:**
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response includes JWT token:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {...}
}
```

**3. Get All Cars:**
```bash
GET http://localhost:5000/api/cars
```

**4. Create Car Listing (Seller):**
```bash
POST http://localhost:5000/api/cars
Authorization: Bearer {token}
Content-Type: multipart/form-data

Form Data:
- title: 2023 Tesla Model 3
- description: Pristine condition...
- price: 45000
- year: 2023
- mileage: 5000
- condition: Excellent
- location: San Francisco, CA
- bodyType: Sedan
- transmission: Automatic
- fuelType: Electric
- color: White
- features: Autopilot,Glass Roof
- images: [file1.jpg, file2.jpg, ...]
```

---

## DATABASE SCHEMA

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  phone: String,
  password: String (hashed),
  userType: String (buyer/seller),
  verified: Boolean,
  rating: Number,
  totalReviews: Number,
  listings: [Car._id],
  favorites: [Car._id],
  createdAt: Date
}
```

### Car Collection
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  price: Number,
  year: Number,
  mileage: Number,
  condition: String,
  location: String,
  bodyType: String,
  transmission: String,
  fuelType: String,
  color: String,
  features: [String],
  images: [String],
  seller: User._id,
  views: Number,
  likes: [User._id],
  status: String (active/sold/pending/inactive),
  createdAt: Date,
  updatedAt: Date
}
```

---

## SECURITY FEATURES

1. **Password Hashing**: Bcrypt with salt rounds = 10
2. **JWT Authentication**: Tokens expire in 7 days
3. **CORS Protection**: Only specified origins allowed
4. **File Upload Validation**: Only image formats, 5MB limit
5. **Role-Based Access**: Sellers only can create listings
6. **Owner Verification**: Can only edit/delete own listings
7. **Input Validation**: All fields validated before DB save

---

## TROUBLESHOOTING

### Backend Won't Start
```
Error: MongoDB connection failed
Solution: 
1. Check MongoDB is running: mongod
2. Verify MONGODB_URI in .env
3. Check network connection if using MongoDB Atlas
```

### CORS Errors
```
Error: Access to XMLHttpRequest blocked by CORS policy
Solution:
1. Update CORS_ORIGIN in .env to your frontend URL
2. Restart backend server
```

### Image Upload Failed
```
Error: Unsupported media type or file too large
Solution:
1. Check file is image format (jpg, png, gif)
2. File size must be < 5MB
3. Check /uploads directory exists and is writable
```

### JWT Token Invalid
```
Error: Not authorized to access this route
Solution:
1. Token may be expired (valid for 7 days)
2. Re-login to get new token
3. Check token is in Authorization header: "Bearer {token}"
```

---

## DEPLOYMENT CHECKLIST

- [ ] Change JWT_SECRET to random secure string
- [ ] Set NODE_ENV=production
- [ ] Update MONGODB_URI to production database
- [ ] Update CORS_ORIGIN to production domain
- [ ] Setup SSL/HTTPS
- [ ] Enable rate limiting
- [ ] Setup database backups
- [ ] Configure file upload storage (consider S3/Cloud Storage)
- [ ] Add email verification
- [ ] Setup payment processing
- [ ] Add monitoring and logging
- [ ] Test all API endpoints

---

## NEXT STEPS / ENHANCEMENTS

1. **Email Verification**: Send email to verify new accounts
2. **Password Reset**: Implement forgot password flow
3. **File Storage**: Move to AWS S3 or similar for scalability
4. **Messaging System**: Real-time chat between buyers/sellers
5. **Ratings & Reviews**: Add review system for sellers
6. **Payment Integration**: Stripe/PayPal for transactions
7. **Admin Dashboard**: Manage users and listings
8. **Email Notifications**: Send alerts for messages, listings
9. **Mobile App**: React Native version
10. **Analytics**: Track user behavior, popular searches

---

## SUPPORT & DOCUMENTATION

- Express.js: https://expressjs.com
- Mongoose: https://mongoosejs.com
- JWT: https://jwt.io
- Multer: https://github.com/expressjs/multer
- React: https://react.dev
- MongoDB: https://docs.mongodb.com

