const jwt = require("jsonwebtoken");
const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    // Check Authorization Header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "No token provided.",
      });
    }
    // Extract Token
    const token = authHeader.split(" ")[1];
    // Verify Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Attach User Data to Request
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };
    next();
  } catch (error) {
    console.error("Authentication Error:", error.message);
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};
module.exports = authMiddleware;