// models/Event.js

const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Event name is required'] },
  date: { type: Date, required: [true, 'Event date is required'] },
  location: { type: String, required: [true, 'Event location is required'] },
  description: { type: String },
  totalTickets: { type: Number, required: [true, 'Total tickets is required'] },
  ticketPrice: { type: Number, required: [true, 'Ticket price is required'] },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'CreatedBy (user) is required']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);
