const { generateToken } = require("../utils/jwt");
const bcrypt = require("bcrypt");
const ROLES = require("../constants/roles");
const userRepository = require("../repositories/userRepository");
const organizationRepository = require("../repositories/organizationRepository");
const { isValidEmail, isStrongPassword } = require("../utils/validators");

const superAdminLogin = async (email, password) => {
  email = (email || "").trim().toLowerCase();
  password = (password || "").trim();

  if (!email || !password) {
    throw {
      statusCode: 400,
      message: "Email and password are required.",
    };
  }

  if (
    email !== process.env.SUPER_ADMIN_EMAIL ||
    password !== process.env.SUPER_ADMIN_PASSWORD
  ) {
    throw {
      statusCode: 401,
      message: "Invalid email or password.",
    };
  }

  const token = generateToken({
    role: "SUPER_ADMIN",
  });

  return {
    success: true,
    message: "Login successful.",
    data: {
      token,
      user: {
        // id: null,
        // name: "Super Admin",
        email: process.env.SUPER_ADMIN_EMAIL,
        role: "SUPER_ADMIN",
        // organizationId: null
      },
    },
  };
};
/*
|--------------------------------------------------------------------------
| Organization Admin Signup
|--------------------------------------------------------------------------
| Registers a new Organization Admin.
*/

const signup = async ({ organizationId, name, email, password }) => {
  // -------------------------
  // Trim Input Values
  // -------------------------
  name = (name || "").trim();
  email = (email || "").trim().toLowerCase();
  password = (password || "").trim();
  // -------------------------
  // Required Field Validation
  // -------------------------
  if (!organizationId || !name || !email || !password) {
    throw {
      statusCode: 400,
      message: "All fields are required.",
    };
  }
  // -------------------------
  // Validate Organization
  // -------------------------
  const organization =
    await organizationRepository.findOrganizationById(organizationId);
  if (!organization) {
    throw {
      statusCode: 404,
      message: "Organization not found.",
    };
  }
  // -------------------------
  // Check Existing Email
  // -------------------------
  const existingUser = await userRepository.findUserByEmail(email);
  if (existingUser) {
    throw {
      statusCode: 409,
      message: "Email already exists.",
    };
  }

  // ------------------------
  // Hash Password
  // -------------------------
  const hashedPassword = await bcrypt.hash(password, 10);
  // -------------------------
  // Save User
  // -------------------------
  await userRepository.createUser({
    organizationId,
    name,
    email,
    password: hashedPassword,
    role: ROLES.ADMIN,
  });
  // -------------------------
  // Response
  // -------------------------
  return {
    success: true,
    message: "Admin registered successfully.",
  };
};

/*
|--------------------------------------------------------------------------
| Organization Admin Login
|--------------------------------------------------------------------------
| Authenticates an Organization Admin and returns a JWT.
*/

const login = async ({ email, password }) => {
  // -------------------------
  // Trim Input
  // -------------------------
  email = (email || "").trim().toLowerCase();
  password = (password || "").trim();
  // -------------------------
  // Required Fields
  // -------------------------
  if (!email || !password) {
    throw {
      statusCode: 400,
      message: "Email and password are required.",
    };
  }
  if (!isValidEmail(email)) {
    throw {
      statusCode: 400,
      message: "Please enter a valid email address.",
    };
  }

  // -------------------------
  // Find User
  // -------------------------
  const user = await userRepository.findUserByEmail(email);
  if (!user) {
    throw {
      statusCode: 401,
      message: "Invalid email or password.",
    };
  }
  // -------------------------
  // Compare Password
  // -------------------------
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw {
      statusCode: 401,
      message: "Invalid email or password.",
    };
  }
  // -------------------------
  // Generate JWT
  // -------------------------
  const token = generateToken({
    userId: user.id,
    organizationId: user.organization_id,
    role: user.role,
  });
  // -------------------------
  // Success Response
  // -------------------------
  return {
    success: true,
    message: "Login successful.",
    data: {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        organizationId: user.organization_id,
      },
    },
  };
};

module.exports = {
  superAdminLogin,
  signup,
  login,
};
