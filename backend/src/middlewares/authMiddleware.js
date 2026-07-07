const { verifyToken } = require("../utils/jwt");

/*
|--------------------------------------------------------------------------
| Authentication Middleware
|--------------------------------------------------------------------------
| Verifies the JWT token sent in the Authorization header.
| If valid, attaches the decoded user information to req.user.
*/

const authenticate = (req, res, next) => {
  // Get Authorization header
  const authHeader = req.headers.authorization;

  // Check if Authorization header exists
  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Access token is required.",
    });
  }

  // Expected format:
  // Authorization: Bearer <token>
  // Check if token exists
  const [bearer, token] = authHeader.split(" ");

  if (bearer !== "Bearer" || !token) {
    return res.status(401).json({
      success: false,
      message: "Invalid authorization header.",
    });
  }

  try {
    // Verify JWT
    const decoded = verifyToken(token);

    // Store decoded payload
    req.user = decoded;

    // Continue to next middleware/controller
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};

module.exports = authenticate;
