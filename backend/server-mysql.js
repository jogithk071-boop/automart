const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { sequelize } = require('./database');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  credentials: false,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/authRoutes-mysql'));
app.use('/api/cars', require('./routes/carRoutes-mysql'));
app.use('/api/users', require('./routes/userRoutes-mysql'));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Server is running', 
    database: 'MySQL',
    timestamp: new Date() 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(err.status || 500).json({ 
    success: false, 
    message: err.message || 'Internal Server Error', 
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined 
  });
});

// Initialize database and start server
async function startServer() {
  try {
    console.log('✓ Connecting to MySQL Database...');
    await sequelize.authenticate();
    console.log('✓ MySQL Database Connected');
    
    console.log('✓ Syncing database models...');
    await sequelize.sync({ alter: true });
    console.log('✓ Database synced');
    
    console.log(`✓ Starting server on port ${PORT}...`);
    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 Using MySQL Database`);
      console.log(`✅ CORS enabled`);
    });
    
    // Graceful error handling
    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use`);
      } else {
        console.error('❌ Server Error:', err.message);
      }
      process.exit(1);
    });
    
    // Handle uncaught exceptions
    process.on('uncaughtException', (err) => {
      console.error('❌ Uncaught Exception:', err.message);
      server.close(() => process.exit(1));
    });
    
    // Handle unhandled promise rejections
    process.on('unhandledRejection', (reason, promise) => {
      console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
    });
  } catch (err) {
    console.error('❌ Fatal Error:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
}

startServer();
