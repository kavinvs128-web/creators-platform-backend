import jwt from 'jsonwebtoken';

// JWT Authentication middleware
// This middleware verifies JWT tokens and protects routes
const auth = (req, res, next) => {
  // Extract token from Authorization header
  // Expected format: "Bearer <token>"
  const authHeader = req.header('Authorization');
  const token = authHeader && authHeader.replace('Bearer ', '');

  // Check if token exists
  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'No token provided, authorization denied' 
    });
  }

  try {
    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Add user info to request object
    req.user = decoded;
    
    // Continue to next middleware/route
    next();
    
  } catch (error) {
    console.error('JWT verification error:', error);
    return res.status(401).json({ 
      success: false, 
      message: 'Token is not valid' 
    });
  }
};

export default auth;