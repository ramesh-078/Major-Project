// models/Ticket.js

const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['booked', 'cancelled'], default: 'booked' },
  qrCode: { type: String }, // 🆕 Added this line
}, {
  timestamps: true
});

module.exports = mongoose.model('Ticket', ticketSchema);
