const Car = require('../models/Car');
const User = require('../models/User');
const path = require('path');

// @desc    Get all cars
// @route   GET /api/cars
// @access  Public
exports.getAllCars = async (req, res) => {
  try {
    const { bodyType, condition, fuelType, minPrice, maxPrice, minYear, maxYear, search } = req.query;

    let filter = { status: 'active' };

    if (bodyType) filter.bodyType = bodyType;
    if (condition) filter.condition = condition;
    if (fuelType) filter.fuelType = fuelType;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseInt(minPrice);
      if (maxPrice) filter.price.$lte = parseInt(maxPrice);
    }
    if (minYear || maxYear) {
      filter.year = {};
      if (minYear) filter.year.$gte = parseInt(minYear);
      if (maxYear) filter.year.$lte = parseInt(maxYear);
    }
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }

    const cars = await Car.find(filter)
      .populate('seller', 'name rating totalReviews verified')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: cars.length,
      cars
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching cars',
      error: error.message 
    });
  }
};

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
exports.getCarById = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate('seller', 'name email phone rating totalReviews verified');

    if (!car) {
      return res.status(404).json({ 
        success: false, 
        message: 'Car not found' 
      });
    }

    res.status(200).json({
      success: true,
      car
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching car',
      error: error.message 
    });
  }
};

// @desc    Create new car listing
// @route   POST /api/cars
// @access  Private (Sellers only)
exports.createCar = async (req, res) => {
  try {
    const { title, description, price, year, mileage, condition, location, bodyType, transmission, fuelType, color, features } = req.body;

    // Validate required fields
    if (!title || !description || !price || !year || !mileage || !condition || !location || !bodyType || !transmission || !fuelType || !color) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide all required fields' 
      });
    }

    // Get image paths
    const images = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    if (images.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please upload at least one image' 
      });
    }

    const car = await Car.create({
      title,
      description,
      price,
      year,
      mileage,
      condition,
      location,
      bodyType,
      transmission,
      fuelType,
      color,
      features: features ? (Array.isArray(features) ? features : features.split(',')) : [],
      images,
      seller: req.user.id
    });

    // Add car to user's listings
    await User.findByIdAndUpdate(
      req.user.id,
      { $push: { listings: car._id } }
    );

    res.status(201).json({
      success: true,
      message: 'Car listing created successfully',
      car
    });
  } catch (error) {
    console.error('Create car error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error creating car listing',
      error: error.message 
    });
  }
};

// @desc    Update car listing
// @route   PUT /api/cars/:id
// @access  Private (Owner only)
exports.updateCar = async (req, res) => {
  try {
    let car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ 
        success: false, 
        message: 'Car not found' 
      });
    }

    // Check if user is the car owner
    if (car.seller.toString() !== req.user.id && req.user.userType !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to update this listing' 
      });
    }

    // Handle images if provided
    if (req.files && req.files.length > 0) {
      req.body.images = req.files.map(file => `/uploads/${file.filename}`);
    }

    car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      message: 'Car listing updated successfully',
      car
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error updating car listing',
      error: error.message 
    });
  }
};

// @desc    Delete car listing
// @route   DELETE /api/cars/:id
// @access  Private (Owner only)
exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ 
        success: false, 
        message: 'Car not found' 
      });
    }

    // Check if user is the car owner
    if (car.seller.toString() !== req.user.id && req.user.userType !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to delete this listing' 
      });
    }

    // Remove car from user's listings
    await User.findByIdAndUpdate(
      car.seller,
      { $pull: { listings: car._id } }
    );

    await Car.findByIdAndRemove(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Car listing deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting car listing',
      error: error.message 
    });
  }
};

// @desc    Toggle favorite/like on car
// @route   POST /api/cars/:id/favorite
// @access  Private
exports.toggleFavorite = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ 
        success: false, 
        message: 'Car not found' 
      });
    }

    const userId = req.user.id;

    if (car.likes.includes(userId)) {
      car.likes = car.likes.filter(id => id.toString() !== userId);
    } else {
      car.likes.push(userId);
    }

    await car.save();

    // Also update user's favorites
    const isFavorited = car.likes.includes(userId);
    if (isFavorited) {
      await User.findByIdAndUpdate(userId, { $addToSet: { favorites: car._id } });
    } else {
      await User.findByIdAndUpdate(userId, { $pull: { favorites: car._id } });
    }

    res.status(200).json({
      success: true,
      message: isFavorited ? 'Car added to favorites' : 'Car removed from favorites',
      isFavorited,
      likesCount: car.likes.length
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error toggling favorite',
      error: error.message 
    });
  }
};

// @desc    Get user's listings
// @route   GET /api/cars/user/listings
// @access  Private
exports.getUserListings = async (req, res) => {
  try {
    const cars = await Car.find({ seller: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: cars.length,
      cars
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching listings',
      error: error.message 
    });
  }
};

// @desc    Get user's favorites
// @route   GET /api/cars/user/favorites
// @access  Private
exports.getUserFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('favorites');

    res.status(200).json({
      success: true,
      count: user.favorites.length,
      cars: user.favorites
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching favorites',
      error: error.message 
    });
  }
};
