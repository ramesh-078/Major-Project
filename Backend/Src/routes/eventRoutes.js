// routes/eventRoutes.js

const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const eventController = require('../controllers/eventController');

// Public: Get all events
router.get('/', eventController.getAllEvents);

// Protected: Create new event (admin or authorized user)
router.post('/', authMiddleware, eventController.createEvent);

module.exports = router;
