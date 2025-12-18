require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('../db'); // Import your db connection module

console.log('🚀 Starting server script...');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Environment variables
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

console.log('🔧 Loaded Environment Variables:');
console.log('   PORT:', PORT);
console.log('   JWT_SECRET:', JWT_SECRET ? '✅ Present' : '❌ Missing');

if (!JWT_SECRET) {
  console.error('❌ Required environment variable JWT_SECRET missing! Please check .env file.');
  process.exit(1);
}

// Connect to MongoDB (async)
(async () => {
  try {
    await connectDB();
  } catch (err) {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  }
})();

// Import routes
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const eventRoutes = require('./routes/eventRoutes');
const ticketRoutes = require('./routes/ticketRoutes'); // Ticket routes

// Route usage
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);

// Health check route
app.get('/', (req, res) => {
  res.send('🎉 Smart Ticketing Backend is running!');
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🌐 Server running on http://localhost:${PORT}`);
});
