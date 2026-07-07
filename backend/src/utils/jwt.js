const jwt = require("jsonwebtoken");

/*
|--------------------------------------------------------------------------
| Generate JWT Token
|--------------------------------------------------------------------------
| Creates a signed JWT token using the payload provided.
*/

const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
};

/*
|--------------------------------------------------------------------------
| Verify JWT Token
|--------------------------------------------------------------------------
| Verifies whether the token is valid.
*/

const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

module.exports = {
  generateToken,
  verifyToken,
};
