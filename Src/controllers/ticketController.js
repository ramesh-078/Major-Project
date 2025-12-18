// controllers/ticketController.js

const QRCode = require('qrcode');
const Ticket = require('../models/Ticket');
const Event = require('../models/Event');

// Book tickets (already you have this)
exports.bookTicket = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { quantity } = req.body;
    const userId = req.user.id;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ error: 'Event not found' });

    if (quantity > event.totalTickets) {
      return res.status(400).json({ error: 'Not enough tickets available' });
    }

    // Create tickets
    const ticketPromises = Array.from({ length: quantity }).map(async () => {
      const newTicket = new Ticket({
        event: eventId,
        user: userId,
        status: 'booked'
      });

      const savedTicket = await newTicket.save();

      // Generate QR code based on ticket ID
      const qrData = `TicketID:${savedTicket._id}|Event:${event.name}|User:${userId}`;
      const qrCode = await QRCode.toDataURL(qrData);

      // Save QR code to ticket
      savedTicket.qrCode = qrCode;
      await savedTicket.save();

      return savedTicket;
    });

    const bookedTickets = await Promise.all(ticketPromises);

    // Decrease available tickets
    event.totalTickets -= quantity;
    await event.save();

    res.status(201).json({ message: 'Tickets booked successfully', tickets: bookedTickets });
  } catch (err) {
    console.error('Error booking ticket:', err);
    res.status(500).json({ error: 'Failed to book tickets' });
  }
};

// Get tickets of logged-in user
exports.getMyTickets = async (req, res) => {
  try {
    const userId = req.user.id;
    const tickets = await Ticket.find({ user: userId }).populate('event');
    res.json(tickets);
  } catch (err) {
    console.error('Error fetching user tickets:', err);
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
};

// Verify ticket via QR scan
exports.verifyTicket = async (req, res) => {
  try {
    const ticketId = req.params.ticketId;

    const ticket = await Ticket.findById(ticketId).populate('event user');
    if (!ticket) return res.status(404).json({ error: 'Ticket not found' });

    if (ticket.status === 'used') {
      return res.status(400).json({ error: 'Ticket already used' });
    }

    // Mark as used
    ticket.status = 'used';
    await ticket.save();

    res.json({
      message: '✅ Ticket verified and marked as used',
      ticket
    });
  } catch (err) {
    console.error('Ticket verification error:', err);
    res.status(500).json({ error: 'Failed to verify ticket' });
  }
};
