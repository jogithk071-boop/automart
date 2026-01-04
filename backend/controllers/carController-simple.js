const db = require('../db');

// @desc    Get all cars with filters
// @route   GET /api/cars
// @access  Public
exports.getAllCars = (req, res) => {
  try {
    const { search, minPrice, maxPrice } = req.query;
    const cars = db.getAllCars({ search, minPrice, maxPrice });
    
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

// @desc    Get single car by ID
// @route   GET /api/cars/:id
// @access  Public
exports.getCarById = (req, res) => {
  try {
    const car = db.findCarById(req.params.id);
    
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

// @desc    Create car listing
// @route   POST /api/cars
// @access  Private (Seller only)
exports.createCar = (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ 
        success: false, 
        message: 'Unauthorized' 
      });
    }

    const { title, description, price, year, mileage, location, condition } = req.body;

    // Validate input
    if (!title || !price || !year || !mileage || !location) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide all required fields' 
      });
    }

    // Handle file upload if provided
    let images = [];
    if (req.files && req.files.length > 0) {
      images = req.files.map(f => `/uploads/${f.filename}`);
    }

    // Create car
    const car = db.createCar({
      title,
      description,
      price: parseInt(price),
      year: parseInt(year),
      mileage: parseInt(mileage),
      location,
      condition: condition || 'Excellent',
      sellerId: userId,
      images
    });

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
// @access  Private (Seller only)
exports.updateCar = (req, res) => {
  try {
    const userId = req.user?.id;
    const car = db.findCarById(req.params.id);

    if (!car) {
      return res.status(404).json({ 
        success: false, 
        message: 'Car not found' 
      });
    }

    if (car.sellerId !== userId) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to update this car' 
      });
    }

    const updatedCar = db.updateCar(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: 'Car listing updated successfully',
      car: updatedCar
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error updating car',
      error: error.message 
    });
  }
};

// @desc    Delete car listing
// @route   DELETE /api/cars/:id
// @access  Private (Seller only)
exports.deleteCar = (req, res) => {
  try {
    const userId = req.user?.id;
    const car = db.findCarById(req.params.id);

    if (!car) {
      return res.status(404).json({ 
        success: false, 
        message: 'Car not found' 
      });
    }

    if (car.sellerId !== userId) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to delete this car' 
      });
    }

    db.deleteCar(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Car listing deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting car',
      error: error.message 
    });
  }
};

// @desc    Toggle favorite
// @route   POST /api/cars/:id/favorite
// @access  Private
exports.toggleFavorite = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Favorite toggled'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error toggling favorite',
      error: error.message 
    });
  }
};
