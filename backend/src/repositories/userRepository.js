const pool = require("../config/db");

/*
|--------------------------------------------------------------------------
| Find User By Email
|--------------------------------------------------------------------------
| Returns a user based on email.
*/

const findUserByEmail = async (email) => {
  const query = `
    SELECT
      id,
      organization_id,
      name,
      email,
      password,
      role
    FROM users
    WHERE email = ?
  `;

  const [rows] = await pool.execute(query, [email]);

  return rows[0];
};

/*
|--------------------------------------------------------------------------
| Create User
|--------------------------------------------------------------------------
| Inserts a new user into the database.
*/

const createUser = async ({ organizationId, name, email, password, role }) => {
  const query = `
    INSERT INTO users
      (
        organization_id,
        name,
        email,
        password,
        role
      )
    VALUES (?, ?, ?, ?, ?)
  `;

  const [result] = await pool.execute(query, [
    organizationId,
    name,
    email,
    password,
    role,
  ]);

  return {
    id: result.insertId,
    organizationId,
    name,
    email,
    role,
  };
};

module.exports = {
  findUserByEmail,
  createUser,
};
