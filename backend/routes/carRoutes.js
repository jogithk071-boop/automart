const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', carController.getAllCars);
router.get('/:id', carController.getCarById);

// Private routes
router.post('/', protect, authorize('seller'), upload.array('images', 10), carController.createCar);
router.put('/:id', protect, upload.array('images', 10), carController.updateCar);
router.delete('/:id', protect, carController.deleteCar);

// Favorite routes
router.post('/:id/favorite', protect, carController.toggleFavorite);

// User specific routes
router.get('/user/listings', protect, carController.getUserListings);
router.get('/user/favorites', protect, carController.getUserFavorites);

module.exports = router;
