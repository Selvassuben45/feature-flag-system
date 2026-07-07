const pool = require("../config/db");

/*
|--------------------------------------------------------------------------
| Find Feature By Key
|--------------------------------------------------------------------------
| Returns a feature for a specific organization.
*/

const findFeatureByKey = async (organizationId, featureKey) => {
  const query = `
    SELECT
      id,
      organization_id,
      feature_key,
      enabled
    FROM feature_flags
    WHERE organization_id = ?
      AND feature_key = ?
  `;

  const [rows] = await pool.execute(query, [organizationId, featureKey]);

  return rows[0];
};

/*
|--------------------------------------------------------------------------
| Create Feature
|--------------------------------------------------------------------------
| Inserts a new feature flag.
*/

const createFeature = async ({ organizationId, featureKey, enabled }) => {
  const query = `
    INSERT INTO feature_flags
      (
        organization_id,
        feature_key,
        enabled
      )
    VALUES (?, ?, ?)
  `;

  const [result] = await pool.execute(query, [
    organizationId,
    featureKey,
    enabled,
  ]);

  return {
    id: result.insertId,
    organizationId,
    featureKey,
    enabled,
  };
};

/*
|--------------------------------------------------------------------------
| Get Features By Organization
|--------------------------------------------------------------------------
| Returns all features for an organization.
*/

const getFeaturesByOrganization = async (organizationId) => {
  const query = `
    SELECT
      id,
      feature_key,
      enabled,
      created_at,
      updated_at
    FROM feature_flags
    WHERE organization_id = ?
    ORDER BY created_at DESC
  `;

  const [rows] = await pool.execute(query, [organizationId]);

  return rows;
};

/*
|--------------------------------------------------------------------------
| Find Feature By ID
|--------------------------------------------------------------------------
*/

const findFeatureById = async (id) => {
  const query = `
    SELECT
      *
    FROM feature_flags
    WHERE id = ?
  `;

  const [rows] = await pool.execute(query, [id]);

  return rows[0];
};

/*
|--------------------------------------------------------------------------
| Update Feature
|--------------------------------------------------------------------------
*/

const updateFeature = async ({ id, featureKey, enabled }) => {
  const query = `
    UPDATE feature_flags
    SET
      feature_key = ?,
      enabled = ?
    WHERE id = ?
  `;

  await pool.execute(query, [featureKey, enabled, id]);
};

/*
|--------------------------------------------------------------------------
| Delete Feature
|--------------------------------------------------------------------------
*/

const deleteFeature = async (id) => {
  const query = `
    DELETE FROM feature_flags
    WHERE id = ?
  `;

  await pool.execute(query, [id]);
};

/*
|--------------------------------------------------------------------------
| Find Feature By Key Except Current Feature
|--------------------------------------------------------------------------
*/

const findFeatureByKeyExceptId = async (organizationId, featureKey, id) => {
  const query = `
    SELECT
      id
    FROM feature_flags
    WHERE organization_id = ?
      AND feature_key = ?
      AND id <> ?
  `;

  const [rows] = await pool.execute(query, [organizationId, featureKey, id]);

  return rows[0];
};
/*
|--------------------------------------------------------------------------
| Check Feature
|--------------------------------------------------------------------------
| Returns a feature for a given organization and feature key.
*/

const checkFeature = async (organizationId, featureKey) => {
  const query = `
    SELECT
      feature_key,
      enabled
    FROM feature_flags
    WHERE organization_id = ?
      AND feature_key = ?
  `;

  const [rows] = await pool.execute(query, [organizationId, featureKey]);

  return rows[0];
};
/*
|--------------------------------------------------------------------------
| Find Organization By Name
|--------------------------------------------------------------------------
*/

const findOrganizationByName = async (name) => {
  const query = `
    SELECT
      id,
      name
    FROM organizations
    WHERE name = ?
  `;

  const [rows] = await pool.execute(query, [name]);

  return rows[0];
};

module.exports = {
  findFeatureByKey,
  createFeature,
  getFeaturesByOrganization,
  findFeatureById,
  updateFeature,
  deleteFeature,
  findFeatureByKeyExceptId,
  checkFeature,
  findOrganizationByName,
};
