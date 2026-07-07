/*
|--------------------------------------------------------------------------
| Role Authorization Middleware
|--------------------------------------------------------------------------
| Allows access only if the authenticated user has
| one of the required roles.
*/

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    // Check whether authentication middleware
    // has attached the user information.
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
    }

    // Check whether user's role is allowed
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to access this resource.",
      });
    }

    // User is authorized
    next();
  };
};

module.exports = authorize;
