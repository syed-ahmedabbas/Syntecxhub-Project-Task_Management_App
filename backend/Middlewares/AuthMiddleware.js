const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ message: 'Unauthorized, JWT token is required', success: false });
    }
    
    // Authorization header format: "Bearer <token>"
    const token = authHeader.split(' ')[1] || authHeader;
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized, JWT token is missing', success: false });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'jwt_secret_key_12345');
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Unauthorized, JWT token invalid or expired', success: false });
    }
};

const ensureAuthenticated = protect;

module.exports = { protect, ensureAuthenticated };
