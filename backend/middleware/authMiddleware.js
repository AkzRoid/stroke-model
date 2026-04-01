import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// AUTH MIDDLEWARE (Protect Routes)
export const protect = async (req, res, next) => {
  // Get token from Authorization header
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request (without password)
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }

    next();

  } catch (error) {
    // Distinguish between JWT errors and database errors
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token' });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired' });
    }
    
    // Log unexpected errors for debugging
    console.error('Auth middleware error:', error);
    return res.status(500).json({ message: 'Server error' });
  }
};
