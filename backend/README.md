# AutoMart Backend API

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Ensure MongoDB is running on your system. If using MongoDB locally:
```bash
# On Windows (if MongoDB is installed)
mongod
```

Or use MongoDB Atlas (cloud) by updating the MONGODB_URI in .env

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Environment Variables

The `.env` file is already configured with defaults. Update as needed:

- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens (change in production)
- `CORS_ORIGIN`: Frontend URL for CORS

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)
- `GET /api/auth/logout` - Logout user (requires auth)

### Cars
- `GET /api/cars` - Get all cars with filters
- `GET /api/cars/:id` - Get single car
- `POST /api/cars` - Create new listing (seller only)
- `PUT /api/cars/:id` - Update listing (owner only)
- `DELETE /api/cars/:id` - Delete listing (owner only)
- `POST /api/cars/:id/favorite` - Toggle favorite (requires auth)
- `GET /api/cars/user/listings` - Get user's listings (requires auth)
- `GET /api/cars/user/favorites` - Get user's favorites (requires auth)

### Users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update profile (requires auth)
- `PUT /api/users/password/:id` - Update password (requires auth)
- `GET /api/users/sellers` - Get all verified sellers

## Database Setup

MongoDB collections will be created automatically when you first run the application.

### User Model
- name, email, phone, password
- userType (buyer/seller)
- verified status
- rating and reviews
- listings and favorites

### Car Model
- title, description, price
- year, mileage, condition
- location, bodyType, transmission, fuelType, color
- features array, images array
- seller reference
- views counter

## Image Upload

Images are uploaded to the `/uploads` directory. Make sure this folder exists and has write permissions.

Supported formats: JPEG, JPG, PNG, GIF, WebP
Max file size: 5MB

## Testing

You can test the API using:
- Postman
- cURL
- Thunder Client
- Your frontend application

Example registration request:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123",
    "phone": "+1234567890",
    "userType": "buyer"
  }'
```
