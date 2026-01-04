const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/sellers', userController.getAllSellers);
router.get('/:id', userController.getUserProfile);

// Private routes
router.put('/:id', protect, userController.updateUserProfile);
router.put('/password/:id', protect, userController.updatePassword);

module.exports = router;
