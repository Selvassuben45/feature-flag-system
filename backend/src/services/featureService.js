const featureRepository = require("../repositories/featureRepository");
/*
|--------------------------------------------------------------------------
| Create Feature
|--------------------------------------------------------------------------
| Creates a feature flag for the logged-in organization.
*/

const createFeature = async ({
  organizationId,
  featureKey,
  enabled
}) => {

  // -------------------------
  // Trim Input
  // -------------------------

  featureKey = (featureKey || "").trim().toLowerCase();

  // -------------------------
  // Required Validation
  // -------------------------

  if (!featureKey) {
    throw {
      statusCode: 400,
      message: "Feature key is required."
    };
  }

  // -------------------------
  // Check Duplicate Feature
  // -------------------------

  const existingFeature =
    await featureRepository.findFeatureByKey(
      organizationId,
      featureKey
    );

  if (existingFeature) {
    throw {
      statusCode: 409,
      message: "Feature key already exists."
    };
  }

  // -------------------------
  // Save Feature
  // -------------------------

  const feature =
    await featureRepository.createFeature({
      organizationId,
      featureKey,
      enabled: Boolean(enabled)
    });

  return {
    success: true,
    message: "Feature created successfully.",
    data: feature
  };

};

/*
|--------------------------------------------------------------------------
| Get Features
|--------------------------------------------------------------------------
*/

const getFeatures = async (organizationId) => {

  const features =
    await featureRepository.getFeaturesByOrganization(
      organizationId
    );

  return {
    success: true,
    data: features
  };

};

/*
|--------------------------------------------------------------------------
| Update Feature
|--------------------------------------------------------------------------
| Updates a feature belonging to the logged-in organization.
*/

const updateFeature = async ({
  id,
  organizationId,
  featureKey,
  enabled
}) => {

  // -------------------------
  // Trim Input
  // -------------------------

  featureKey = (featureKey || "").trim().toLowerCase();

  // -------------------------
  // Required Validation
  // -------------------------

  if (!featureKey) {
    throw {
      statusCode: 400,
      message: "Feature key is required."
    };
  }

  // -------------------------
  // Check Feature Exists
  // -------------------------

  const feature = await featureRepository.findFeatureById(id);

  if (!feature) {
    throw {
      statusCode: 404,
      message: "Feature not found."
    };
  }

  // -------------------------
  // Ownership Validation
  // -------------------------

  if (feature.organization_id !== organizationId) {
    throw {
      statusCode: 403,
      message: "You are not authorized to update this feature."
    };
  }

  // -------------------------
  // Duplicate Feature Key Check
  // -------------------------

  const duplicateFeature =
    await featureRepository.findFeatureByKeyExceptId(
      organizationId,
      featureKey,
      id
    );

  if (duplicateFeature) {
    throw {
      statusCode: 409,
      message: "Feature key already exists."
    };
  }

  // -------------------------
  // Update Feature
  // -------------------------

  await featureRepository.updateFeature({
    id,
    featureKey,
    enabled: Boolean(enabled)
  });

  return {
    success: true,
    message: "Feature updated successfully."
  };

};
/*
|--------------------------------------------------------------------------
| Delete Feature
|--------------------------------------------------------------------------
| Deletes a feature belonging to the logged-in organization.
*/

const deleteFeature = async ({
  id,
  organizationId
}) => {

  // -------------------------
  // Validate Feature ID
  // -------------------------

  if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
    throw {
      statusCode: 400,
      message: "Invalid feature ID."
    };
  }

  // -------------------------
  // Check Feature Exists
  // -------------------------

  const feature = await featureRepository.findFeatureById(id);

  if (!feature) {
    throw {
      statusCode: 404,
      message: "Feature not found."
    };
  }

  // -------------------------
  // Ownership Validation
  // -------------------------

  if (feature.organization_id !== organizationId) {
    throw {
      statusCode: 403,
      message: "You are not authorized to delete this feature."
    };
  }

  // -------------------------
  // Delete Feature
  // -------------------------

  await featureRepository.deleteFeature(id);

  // -------------------------
  // Success Response
  // -------------------------

  return {
    success: true,
    message: "Feature deleted successfully.",
     data: {
    id: Number(id)
  }
  };

};
/*
|--------------------------------------------------------------------------
| Check Feature
|--------------------------------------------------------------------------
*/

const checkFeature = async ({
  organizationName,
  featureKey
}) => {

  organizationName = (organizationName || "").trim();
  featureKey = (featureKey || "").trim().toLowerCase();

  if (!organizationName || !featureKey) {
    throw {
      statusCode: 400,
      message: "Organization name and feature key are required."
    };
  }

  // Find organization first
  const organization = await featureRepository.findOrganizationByName(
    organizationName
  );

  if (!organization) {
    throw {
      statusCode: 404,
      message: "Organization not found."
    };
  }

  // Now search feature using organization.id
  const feature = await featureRepository.checkFeature(
    organization.id,
    featureKey
  );

  if (!feature) {
    return {
      success: true,
      data: {
        organization: organization.name,
        featureKey,
        enabled: false,
        message: "Feature not found."
      }
    };
  }

  return {
    success: true,
    data: {
      organization: organization.name,
      featureKey: feature.feature_key,
      enabled: Boolean(feature.enabled)
    }
  };
};
module.exports = {
  createFeature,
  getFeatures,
  updateFeature,
  deleteFeature,
  checkFeature
};