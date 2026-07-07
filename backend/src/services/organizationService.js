const organizationRepository = require("../repositories/organizationRepository");

/*
|--------------------------------------------------------------------------
| Create Organization
|--------------------------------------------------------------------------
| Validates organization data and creates a new organization.
*/

const createOrganization = async (name) => {
  // Remove leading and trailing spaces
  name = (name || "").trim();
  // Validate organization name
  if (!name) {
    throw {
      statusCode: 400,
      message: "Organization name is required.",
    };
  }

  // Maximum length validation
  if (name.length > 150) {
    throw {
      statusCode: 400,
      message: "Organization name cannot exceed 150 characters.",
    };
  }

  // Check if organization already exists
  const existingOrganization =
    await organizationRepository.findOrganizationByName(name);

  if (existingOrganization) {
    throw {
      statusCode: 409,
      message: "Organization already exists.",
    };
  }

  // Create organization
  const organization = await organizationRepository.createOrganization(name);

  return {
    success: true,
    message: "Organization created successfully.",
    data: organization,
  };
};

/*
|--------------------------------------------------------------------------
| Get All Organizations
|--------------------------------------------------------------------------
*/

const getAllOrganizations = async () => {
  const organizations = await organizationRepository.getAllOrganizations();

  return {
    success: true,
    data: organizations,
  };
};
const getPublicOrganizations = async () => {
  const organizations = await organizationRepository.getPublicOrganizations();

  return {
    success: true,
    data: organizations,
  };
};

module.exports = {
  createOrganization,
  getAllOrganizations,
  getPublicOrganizations,
};
