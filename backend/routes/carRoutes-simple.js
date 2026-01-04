const express = require('express');
const { getAllCars, getCarById, createCar, updateCar, deleteCar, toggleFavorite } = require('../controllers/carController-simple');
const { protect, optionalAuth } = require('../middleware/auth-simple');

const router = express.Router();

router.get('/', optionalAuth, getAllCars);
router.get('/:id', getCarById);
router.post('/', protect, createCar);
router.put('/:id', protect, updateCar);
router.delete('/:id', protect, deleteCar);
router.post('/:id/favorite', protect, toggleFavorite);

module.exports = router;
