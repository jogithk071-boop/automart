# AutoMart - Configuration Reference

## Environment Variables (.env)

### Backend Configuration

```env
# Server
PORT=5000
NODE_ENV=development

# Database - Option A: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/automart

# Database - Option B: MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/automart?retryWrites=true&w=majority

# Authentication
JWT_SECRET=your_super_secret_key_change_this_in_production_12345
JWT_EXPIRE=7d

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_DIR=./uploads

# CORS
CORS_ORIGIN=http://localhost:3000
```

### Frontend Configuration

Create `.env` in frontend root:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## MongoDB Connection Strings

### Local Development
```
mongodb://localhost:27017/automart
```

### MongoDB Atlas (Cloud)
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/automart?retryWrites=true&w=majority
```

**Steps to get MongoDB Atlas connection:**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create Account
3. Create Cluster (select Free tier)
4. Click "Connect"
5. Choose "Connect your application"
6. Copy connection string
7. Replace `<password>` with your password
8. Add `/automart` at end for database name

---

## JWT Secret Generation

Generate a secure JWT secret:

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Using OpenSSL
openssl rand -hex 32

# Using Python
python -c "import secrets; print(secrets.token_hex(32))"
```

Paste the output in `.env`:
```env
JWT_SECRET=your_generated_hex_string_here
```

---

## File Upload Configuration

### Current Setup
- **Storage**: Local filesystem (`/backend/uploads`)
- **Allowed Formats**: JPEG, JPG, PNG, GIF, WebP
- **Max Size**: 5MB per file
- **Max Files**: 10 per listing

### For Production - AWS S3 Integration

Install S3 package:
```bash
npm install aws-sdk
```

Update `.env`:
```env
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_S3_BUCKET=automart-images
AWS_REGION=us-east-1
```

Update `middleware/upload.js`:
```javascript
const AWS = require('aws-sdk');
const s3 = new AWS.S3();

const upload = multer({
  storage: multerS3({
    s3: s3,
    bucket: process.env.AWS_S3_BUCKET,
    key: (req, file, cb) => {
      cb(null, `cars/${Date.now()}-${file.originalname}`);
    }
  })
});
```

---

## Database Indexes (Performance)

To speed up queries, add these indexes:

```javascript
// In backend/models/Car.js or use MongoDB shell

db.cars.createIndex({ "title": "text", "description": "text", "location": "text" });
db.cars.createIndex({ "price": 1 });
db.cars.createIndex({ "year": 1 });
db.cars.createIndex({ "seller": 1 });
db.cars.createIndex({ "status": 1 });
db.cars.createIndex({ "bodyType": 1 });
db.cars.createIndex({ "createdAt": -1 });

db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "userType": 1 });
db.users.createIndex({ "verified": 1 });
```

---

## Email Configuration (Optional)

Add email sending for verification and notifications:

```bash
npm install nodemailer
```

Create `.env` variables:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
FROM_EMAIL=noreply@automart.com
```

Add email service:
```javascript
// backend/services/emailService.js
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD
  }
});

exports.sendVerificationEmail = async (email, token) => {
  const verificationUrl = `${process.env.FRONTEND_URL}/verify/${token}`;
  
  await transporter.sendMail({
    from: process.env.FROM_EMAIL,
    to: email,
    subject: 'Verify your AutoMart account',
    html: `Click <a href="${verificationUrl}">here</a> to verify`
  });
};
```

---

## Payment Integration (Optional)

### Stripe Setup

```bash
npm install stripe
```

Create `.env` variables:
```env
STRIPE_SECRET_KEY=sk_test_xxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxx
```

Create payment controller:
```javascript
// backend/controllers/paymentController.js
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.createPayment = async (req, res) => {
  const { amount, currency } = req.body;
  
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: currency || 'usd',
      metadata: {
        userId: req.user.id
      }
    });
    
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
```

---

## Deployment Configuration

### Heroku Backend Deployment

Create `Procfile`:
```
web: node server.js
```

Deploy:
```bash
heroku login
heroku create automart-backend
git push heroku main
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set CORS_ORIGIN=https://your-frontend.com
```

### Vercel Frontend Deployment

Create `vercel.json`:
```json
{
  "env": {
    "REACT_APP_API_URL": "@automart-api-url"
  }
}
```

Deploy:
```bash
npm install -g vercel
vercel
```

---

## Rate Limiting (Security)

Add rate limiting to prevent abuse:

```bash
npm install express-rate-limit
```

Create `middleware/rateLimiter.js`:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later'
});

module.exports = limiter;
```

Use in `server.js`:
```javascript
const limiter = require('./middleware/rateLimiter');
app.use('/api/', limiter);
```

---

## Logging Configuration

Add logging with Winston:

```bash
npm install winston
```

Create `config/logger.js`:
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

module.exports = logger;
```

---

## Database Backup

### MongoDB Backup Command

```bash
# Local MongoDB
mongodump --uri="mongodb://localhost:27017/automart" --out=./backups

# MongoDB Atlas
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/automart" --out=./backups

# Restore
mongorestore --uri="mongodb://localhost:27017/automart" ./backups/automart
```

Schedule automated backups using cron (Linux/Mac):
```bash
# Backup daily at 2 AM
0 2 * * * mongodump --uri="mongodb://..." --out=/backups/$(date +\%Y\%m\%d)
```

---

## Development vs Production

### Development (.env)
```env
NODE_ENV=development
JWT_SECRET=dev_secret_key
MONGODB_URI=mongodb://localhost:27017/automart
CORS_ORIGIN=http://localhost:3000
```

### Production (.env)
```env
NODE_ENV=production
JWT_SECRET=production_secret_key_min_32_chars
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/automart
CORS_ORIGIN=https://yourdomain.com
MAX_FILE_SIZE=10485760
```

---

## Performance Optimization

### Database Query Optimization
```javascript
// Use lean() for read-only queries
const cars = await Car.find().lean();

// Select only needed fields
const cars = await Car.find({}).select('title price images location');

// Use pagination
const cars = await Car.find()
  .limit(20)
  .skip(page * 20)
  .sort({ createdAt: -1 });
```

### Image Optimization
```bash
npm install sharp
```

Optimize images on upload:
```javascript
const sharp = require('sharp');

app.post('/upload', upload.single('image'), async (req, res) => {
  await sharp(req.file.path)
    .resize(1200, 800)
    .jpeg({ quality: 80 })
    .toFile(`./uploads/optimized-${req.file.filename}`);
});
```

---

## Monitoring & Analytics

Add New Relic or Datadog:

```bash
npm install newrelic
```

Create `newrelic.js` and require it first in `server.js`:
```javascript
require('newrelic');
const express = require('express');
```

---

## API Documentation

Generate API docs with Swagger:

```bash
npm install swagger-ui-express swagger-jsdoc
```

Create `swagger.js`:
```javascript
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'AutoMart API',
      version: '1.0.0'
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Development' }
    ]
  },
  apis: ['./routes/*.js']
};

const specs = swaggerJsdoc(options);
module.exports = { swaggerUi, specs };
```

Use in `server.js`:
```javascript
const { swaggerUi, specs } = require('./swagger');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
```

Visit: http://localhost:5000/api-docs

