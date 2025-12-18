// middleware/adminMiddleware.js
const adminMiddleware = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: User not authenticated' });
    }

    if (req.user.role && req.user.role.toLowerCase() === 'admin') {
      return next(); // Allow access
    }

    return res.status(403).json({ error: 'Access denied: Admins only' });
  } catch (err) {
    console.error('Admin Middleware Error:', err.message);
    return res.status(500).json({ error: 'Server error in admin middleware' });
  }
};

module.exports = adminMiddleware;
