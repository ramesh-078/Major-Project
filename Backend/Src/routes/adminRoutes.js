const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const isAdmin = require('../middleware/adminMiddleware');
const adminController = require('../controllers/adminController');

router.use(authMiddleware); // Protect all routes below
router.use(isAdmin);        // Only admins allowed

// Example Admin route
router.get('/admin-only-data', adminController.getData);

// ✅ New: Get all users (admin only)
router.get('/users', adminController.getAllUsers);

module.exports = router;
