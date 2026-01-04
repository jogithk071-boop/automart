# AutoMart - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Node.js installed (https://nodejs.org)
- MongoDB running locally OR MongoDB Atlas account
- A code editor (VS Code recommended)

---

## STEP 1: Start MongoDB

### Option A: MongoDB Local
```powershell
mongod
```
Keep this running in a separate terminal.

### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create cluster (free tier available)
3. Get connection string
4. Update in `backend/.env`: `MONGODB_URI=your_connection_string`

---

## STEP 2: Install & Start Backend

```powershell
cd backend
npm install
npm run dev
```

Backend runs on: **http://localhost:5000**

---

## STEP 3: Install & Start Frontend

In a new terminal:
```powershell
npm install
npm start
```

Frontend runs on: **http://localhost:3000**

---

## 🎯 TRY IT OUT

### 1. Sign Up
- Click "Sign Up"
- Enter your details
- Choose "Sell Cars" (to list cars) or "Buy Cars"
- Click "Create Account"

### 2. Login
- Click "Login"
- Use your registered email & password

### 3. List a Car (If Seller)
- Click "Dashboard" (appears when logged in as seller)
- Fill in car details
- Upload car images (click upload area)
- Click "List Car"

### 4. Browse Cars
- Click "Marketplace"
- View all cars or search
- Click car to see details
- Add to favorites (heart icon)
- Compare multiple cars

---

## 📁 IMPORTANT FILES

| File | Purpose |
|------|---------|
| `backend/server.js` | Backend entry point |
| `backend/.env` | Backend configuration |
| `backend/package.json` | Backend dependencies |
| `api.js` | Frontend API service |
| `index.html` | Frontend main component |
| `SETUP_GUIDE.md` | Detailed setup instructions |
| `BACKEND_FEATURES.md` | Complete feature list |

---

## 🔧 TROUBLESHOOTING

### "Cannot connect to MongoDB"
- Check MongoDB is running: `mongod`
- Check MONGODB_URI in `.env` is correct
- If using Atlas, check connection string and IP whitelist

### "CORS Error"
- Backend and frontend must be different ports
- Backend: 5000, Frontend: 3000
- Update `CORS_ORIGIN` in backend/.env if needed

### "Image upload failed"
- Check `/uploads` directory exists
- File must be image format (jpg, png, gif)
- File size must be < 5MB

### "Port already in use"
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with number from above)
taskkill /PID <PID> /F
```

---

## 📊 DEFAULT TEST ACCOUNT

Try logging in with email/password or create a new account:
```
Email: test@automart.com
Password: Test123456
Type: Buyer or Seller
```

---

## 🎨 USER ROLES

### Buyer
- Browse and search cars
- View car details
- Add cars to favorites
- Compare cars
- Contact sellers

### Seller
- List cars for sale
- Upload multiple images
- Edit listings
- Delete listings
- View dashboard stats

---

## 📱 KEY FEATURES

✅ **Authentication**
- Secure login/registration
- Password hashing with Bcrypt
- JWT token-based auth
- Role-based access

✅ **Car Listings**
- Create, read, update, delete
- Multiple image upload
- Advanced filters (price, year, type)
- Search functionality

✅ **User Experience**
- Favorites/Wishlist
- Car comparison (up to 3)
- View counter
- Seller ratings

✅ **Image Management**
- Upload up to 10 images per car
- Automatic resize and storage
- Image validation

---

## 📝 API EXAMPLES

### Register
```bash
POST http://localhost:5000/api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "pass123",
  "confirmPassword": "pass123",
  "phone": "+1234567890",
  "userType": "seller"
}
```

### Login
```bash
POST http://localhost:5000/api/auth/login
{
  "email": "john@example.com",
  "password": "pass123"
}
```

### Get All Cars
```bash
GET http://localhost:5000/api/cars?bodyType=Sedan&minPrice=20000
```

### Create Listing
```bash
POST http://localhost:5000/api/cars
Authorization: Bearer {JWT_TOKEN}
Content-Type: multipart/form-data

Form: title, description, price, year, mileage, condition, location, bodyType, transmission, fuelType, color, features, images
```

---

## 🔐 SECURITY FEATURES

- Passwords hashed with Bcrypt
- JWT authentication (7-day expiry)
- Role-based access control
- CORS protection
- File upload validation
- SQL injection prevention (via Mongoose)
- XSS protection ready

---

## 📚 NEXT STEPS

1. **Customize Styling**
   - Modify Tailwind colors in frontend
   - Update logo and branding

2. **Add Features**
   - Email verification
   - Password reset
   - Messaging system
   - Ratings & reviews
   - Payment processing

3. **Deploy**
   - Deploy backend to Heroku/Railway
   - Deploy frontend to Vercel/Netlify
   - Use MongoDB Atlas for database

4. **Scale**
   - Add database indexes
   - Implement caching (Redis)
   - Use CDN for images
   - Add API rate limiting

---

## 📞 SUPPORT

For issues:
1. Check `SETUP_GUIDE.md` for detailed setup
2. Check `BACKEND_FEATURES.md` for API details
3. Check browser console for errors
4. Check backend logs in terminal

---

## ✨ FEATURES IMPLEMENTED

- ✅ User registration with email & phone
- ✅ Secure login with password hashing
- ✅ JWT authentication with 7-day expiry
- ✅ Create car listings (sellers only)
- ✅ Upload multiple car images (up to 10)
- ✅ Search and filter cars
- ✅ View car details and seller info
- ✅ Add/remove favorites
- ✅ Compare cars (up to 3)
- ✅ User profile management
- ✅ Seller dashboard
- ✅ Image storage and retrieval
- ✅ Role-based access control
- ✅ Responsive UI with Tailwind
- ✅ Error handling and validation

---

## 🎉 YOU'RE ALL SET!

Open http://localhost:3000 in your browser and start exploring AutoMart!

Happy selling and buying! 🚗
