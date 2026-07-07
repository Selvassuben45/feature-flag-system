const pool = require("../config/db");

/*
|--------------------------------------------------------------------------
| Find Organization By Name
|--------------------------------------------------------------------------
| Returns an organization if it already exists.
*/

const findOrganizationByName = async (name) => {
  const query = `
    SELECT id, name
    FROM organizations
    WHERE name = ?
  `;

  const [rows] = await pool.execute(query, [name]);

  return rows[0];
};

/*
|--------------------------------------------------------------------------
| Create Organization
|--------------------------------------------------------------------------
| Inserts a new organization into the database.
*/

const createOrganization = async (name) => {
  const query = `
    INSERT INTO organizations (name)
    VALUES (?)
  `;

  const [result] = await pool.execute(query, [name]);

  return {
    id: result.insertId,
    name,
  };
};

/*
|--------------------------------------------------------------------------
| Get All Organizations
|--------------------------------------------------------------------------
*/

const getAllOrganizations = async () => {
  const query = `
    SELECT
      id,
      name,
      created_at,
      updated_at
    FROM organizations
    ORDER BY id ASC
  `;

  const [rows] = await pool.execute(query);

  return rows;
};

/*
|--------------------------------------------------------------------------
| Find Organization By ID
|--------------------------------------------------------------------------
| Returns an organization based on its ID.
*/

const findOrganizationById = async (id) => {
  const query = `
    SELECT
      id,
      name
    FROM organizations
    WHERE id = ?
  `;

  const [rows] = await pool.execute(query, [id]);

  return rows[0];
};

const getPublicOrganizations = async () => {
  const query = `
    SELECT
      id,
      name,
      created_at,
      updated_at
    FROM organizations
    ORDER BY id ASC
  `;

  const [rows] = await pool.execute(query);

  return rows;
};
module.exports = {
  findOrganizationByName,
  createOrganization,
  getAllOrganizations,
  findOrganizationById,
  getPublicOrganizations,
};
