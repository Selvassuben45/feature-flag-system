const bcrypt = require("bcrypt");

const SALT_ROUNDS = 10;

/*
|--------------------------------------------------------------------------
| Hash Password
|--------------------------------------------------------------------------
| Converts a plain text password into a secure bcrypt hash.
*/

const hashPassword = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

/*
|--------------------------------------------------------------------------
| Compare Password
|--------------------------------------------------------------------------
| Compares plain password with hashed password.
*/

const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

module.exports = {
  hashPassword,
  comparePassword,
};
