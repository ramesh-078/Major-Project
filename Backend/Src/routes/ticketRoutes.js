const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const ticketController = require('../controllers/ticketController');

// Book tickets for specific event (auth required)
router.post('/book/:eventId', authMiddleware, ticketController.bookTicket);

// Get logged-in user's tickets (auth required)
router.get('/my', authMiddleware, ticketController.getMyTickets);

// Verify ticket by ID (no auth required)
router.get('/verify/:ticketId', ticketController.verifyTicket);

module.exports = router;
