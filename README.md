# 🚗 AutoMart - Car Selling Platform

Complete full-stack car marketplace platform with user authentication, car listings, image uploads, and advanced search/filtering.

## ✨ Features

### 🔐 User Authentication
- User registration (Buyer/Seller roles)
- Secure login with password hashing
- JWT token-based authentication
- Protected API routes
- Role-based access control

### 🚙 Car Listings
- Create/Read/Update/Delete car listings
- Multiple image upload (up to 10 images)
- Advanced search and filtering
- Car details view with seller info
- View counter for each listing

### 💾 Image Management
- Upload multiple images per listing
- Automatic file validation
- Size limits (5MB per file)
- Local storage with `/uploads` endpoint
- Support for JPEG, JPG, PNG, GIF, WebP

### ❤️ User Features
- Add cars to favorites/wishlist
- Compare multiple cars (up to 3)
- User profile management
- Seller dashboard with stats
- View seller ratings

### 🔍 Search & Filters
- Search by title, location, description
- Filter by price range
- Filter by year range
- Filter by body type
- Filter by condition
- Filter by fuel type

---

## 🏗️ Project Structure

```
selling car/
├── backend/                    # Node.js/Express API
│   ├── models/                 # Mongoose schemas
│   │   ├── User.js
│   │   └── Car.js
│   ├── controllers/            # Request handlers
│   │   ├── authController.js
│   │   ├── carController.js
│   │   └── userController.js
│   ├── routes/                 # API routes
│   │   ├── authRoutes.js
│   │   ├── carRoutes.js
│   │   └── userRoutes.js
│   ├── middleware/             # Custom middleware
│   │   ├── auth.js
│   │   └── upload.js
│   ├── uploads/                # Car images storage
│   ├── server.js               # Entry point
│   ├── package.json
│   ├── .env                    # Configuration
│   └── README.md               # Backend docs
│
├── api.js                      # Frontend API service
├── index.html                  # React main component
│
├── QUICKSTART.md               # Quick start guide (START HERE!)
├── SETUP_GUIDE.md              # Detailed setup instructions
├── BACKEND_FEATURES.md         # Complete API documentation
├── CONFIG_REFERENCE.md         # Configuration examples
├── start-backend.bat           # Windows batch script
└── README.md                   # This file
```

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js v14+ (https://nodejs.org)
- MongoDB (local or MongoDB Atlas)
- VS Code or any editor

### 2. Start Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on: http://localhost:5000

### 3. Start Frontend

In new terminal:
```bash
npm install
npm start
```

Frontend runs on: http://localhost:3000

### 4. Open App
Go to: http://localhost:3000

---

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| **QUICKSTART.md** | Get started in 5 minutes |
| **SETUP_GUIDE.md** | Detailed setup & installation |
| **BACKEND_FEATURES.md** | Complete API reference |
| **CONFIG_REFERENCE.md** | Configuration & deployment |
| **backend/README.md** | Backend-specific docs |

---

## 🔧 Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT + Bcrypt
- **File Upload**: Multer
- **Validation**: Express Validator
- **CORS**: cors middleware

### Frontend
- **Framework**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP**: Fetch API
- **State**: React Hooks (useState, useEffect)

---

## 📝 API Endpoints

### Authentication (`/api/auth`)
```
POST   /register     → Create new user account
POST   /login        → Login with email/password
GET    /me          → Get current user profile
GET    /logout       → Logout user
```

### Cars (`/api/cars`)
```
GET    /            → Get all cars (with filters)
GET    /:id         → Get single car details
POST   /            → Create car listing (seller)
PUT    /:id         → Update listing (owner)
DELETE /:id         → Delete listing (owner)
POST   /:id/favorite → Add/remove favorite
GET    /user/listings → Get user's listings
GET    /user/favorites → Get user's favorites
```

### Users (`/api/users`)
```
GET    /:id         → Get user profile
PUT    /:id         → Update profile
PUT    /password/:id → Change password
GET    /sellers     → Get all sellers
```

---

## 🎯 Usage Examples

### Register
```javascript
const response = await authAPI.register({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'SecurePass123',
  confirmPassword: 'SecurePass123',
  phone: '+1234567890',
  userType: 'seller'
});
```

### List a Car
```javascript
const formData = new FormData();
formData.append('title', '2023 Tesla Model 3');
formData.append('price', 45000);
formData.append('description', 'Excellent condition...');
formData.append('images', imageFile1);
formData.append('images', imageFile2);

const response = await carAPI.createCar(formData);
```

### Search Cars
```javascript
const response = await carAPI.getAllCars({
  bodyType: 'Sedan',
  minPrice: 20000,
  maxPrice: 50000,
  search: 'Tesla'
});
```

---

## 🔐 Security Features

✅ Password hashing with Bcrypt (10 salt rounds)
✅ JWT authentication (7-day expiry)
✅ CORS protection
✅ File upload validation
✅ Input validation and sanitization
✅ Role-based access control
✅ Protected routes with middleware
✅ Environment variables for secrets

---

## 📦 Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  phone: String,
  password: String (hashed),
  userType: 'buyer' | 'seller',
  verified: Boolean,
  rating: Number,
  totalReviews: Number,
  listings: [Car],
  favorites: [Car],
  createdAt: Date
}
```

### Car Model
```javascript
{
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
  seller: User,
  views: Number,
  likes: [User],
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🧪 Testing the API

### Using cURL
```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"pass123"}'

# Get all cars
curl http://localhost:5000/api/cars

# Search cars
curl "http://localhost:5000/api/cars?bodyType=Sedan&minPrice=20000"
```

### Using Postman
1. Import API collection (available in backend/README.md)
2. Set token in Authorization header after login
3. Test each endpoint

---

## ⚠️ Common Issues & Solutions

### MongoDB Connection Error
```
Solution: 
1. Start MongoDB: mongod
2. Check connection string in .env
3. Use MongoDB Atlas if local fails
```

### CORS Error
```
Solution:
1. Check backend is running on 5000
2. Check frontend is running on 3000
3. Update CORS_ORIGIN in .env
```

### Image Upload Failed
```
Solution:
1. File must be image format
2. File size < 5MB
3. /uploads directory exists and writable
```

### Port Already in Use
```
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

---

## 🚀 Deployment

### Backend (Heroku)
```bash
heroku login
heroku create automart-api
git push heroku main
```

### Frontend (Vercel)
```bash
npm install -g vercel
vercel
```

### Database (MongoDB Atlas)
1. Create cluster at https://www.mongodb.com/cloud/atlas
2. Update MONGODB_URI in backend .env
3. Configure IP whitelist

---

## 🎓 Learning Resources

- **Express.js**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **React**: https://react.dev
- **JWT**: https://jwt.io
- **Tailwind**: https://tailwindcss.com

---

## 📋 Roadmap

- [x] User authentication
- [x] Car CRUD operations
- [x] Image upload
- [x] Search & filtering
- [x] Favorites system
- [ ] Messaging system
- [ ] Payment integration
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Mobile app

---

## 📞 Support

1. Check **QUICKSTART.md** for quick answers
2. Check **SETUP_GUIDE.md** for detailed help
3. Check **BACKEND_FEATURES.md** for API reference
4. Check browser console for error messages
5. Check backend logs for server errors

---

## 📄 License

This project is open source and available for educational purposes.

---

## 🙏 Credits

Built with:
- Express.js & Node.js
- MongoDB & Mongoose
- React & React Hooks
- Tailwind CSS
- Lucide Icons

---

## 🎉 Ready to Start?

1. **Read**: QUICKSTART.md
2. **Install**: Backend dependencies
3. **Configure**: .env file
4. **Start**: npm run dev (backend) & npm start (frontend)
5. **Open**: http://localhost:3000
6. **Enjoy**: AutoMart! 🚗

---

**Happy coding! 💻✨**
