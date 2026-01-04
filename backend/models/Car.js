const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a car title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description']
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price']
  },
  year: {
    type: Number,
    required: [true, 'Please provide the year']
  },
  mileage: {
    type: Number,
    required: [true, 'Please provide mileage']
  },
  condition: {
    type: String,
    enum: ['Like New', 'Excellent', 'Good', 'Fair'],
    required: [true, 'Please provide condition']
  },
  location: {
    type: String,
    required: [true, 'Please provide location']
  },
  bodyType: {
    type: String,
    enum: ['Sedan', 'SUV', 'Truck', 'Coupe', 'Hatchback', 'Wagon', 'Van', 'Convertible'],
    required: [true, 'Please provide body type']
  },
  transmission: {
    type: String,
    enum: ['Manual', 'Automatic', 'CVT'],
    required: [true, 'Please provide transmission type']
  },
  fuelType: {
    type: String,
    enum: ['Gasoline', 'Diesel', 'Electric', 'Hybrid'],
    required: [true, 'Please provide fuel type']
  },
  color: {
    type: String,
    required: [true, 'Please provide color']
  },
  features: [{
    type: String
  }],
  images: [{
    type: String,
    required: [true, 'Please provide at least one image']
  }],
  seller: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  views: {
    type: Number,
    default: 0
  },
  likes: [{
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  }],
  status: {
    type: String,
    enum: ['active', 'sold', 'pending', 'inactive'],
    default: 'active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update updatedAt on save
carSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Car', carSchema);
