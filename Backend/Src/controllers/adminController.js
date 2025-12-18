const User = require('../models/Users'); // Adjust path if needed

exports.getData = (req, res) => {
  res.json({ message: 'Welcome, admin! You have access.' });
};

// ✅ New: Get all registered users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password'); // Exclude passwords
    res.status(200).json({ users });
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Server error fetching users' });
  }
};
