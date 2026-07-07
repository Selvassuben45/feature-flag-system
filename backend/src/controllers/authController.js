const authService = require("../services/authService");

/*
|--------------------------------------------------------------------------
| Super Admin Login Controller
|--------------------------------------------------------------------------
| Handles the incoming login request.
*/

const superAdminLogin = async (req, res, next) => {
  try {
    // Extract email and password from request body
    const { email, password } = req.body;

    // Call the service layer
    const result = await authService.superAdminLogin(email, password);

    // Return success response
    return res.status(200).json(result);
  } catch (error) {
    // Pass the error to the global error handler
    next(error);
  }
};

/*
|--------------------------------------------------------------------------
| Organization Admin Signup Controller
|--------------------------------------------------------------------------
| Handles Organization Admin registration.
*/

const signup = async (req, res, next) => {
  try {
    // Read request body
    const { organizationId, name, email, password } = req.body;

    // Call service layer
    const result = await authService.signup({
      organizationId,
      name,
      email,
      password,
    });

    // Send success response
    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

/*
|--------------------------------------------------------------------------
| Organization Admin Login Controller
|--------------------------------------------------------------------------
*/

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login({
      email,
      password,
    });
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
module.exports = {
  superAdminLogin,
  signup,
  login,
};
