const jwt = require('jsonwebtoken');

// Optional authentication middleware for future expansion
const protect = async (req, res, next) => {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
      req.userId = decoded.id;
      next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }
  
  if (!token) {
    // For now, just proceed without auth (optional feature)
    req.userId = 'default-user';
    next();
  }
};

module.exports = { protect };