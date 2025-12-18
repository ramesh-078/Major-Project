// controllers/eventController.js

const Event = require('../models/Event');

exports.createEvent = async (req, res) => {
  try {
    const { name, date, location, description, totalTickets, ticketPrice } = req.body;

    if (!name || !date || !location || !totalTickets || !ticketPrice) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newEvent = new Event({
      name,
      date,
      location,
      description,
      totalTickets,
      ticketPrice,
      createdBy: req.user.id // From authMiddleware
    });

    const savedEvent = await newEvent.save();
    res.status(201).json(savedEvent);
  } catch (err) {
    console.error('❌ Error creating event:', err.message);
    res.status(500).json({ error: 'Failed to create event' });
  }
};

exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.status(200).json(events);
  } catch (err) {
    console.error('❌ Error fetching events:', err.message);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
};
