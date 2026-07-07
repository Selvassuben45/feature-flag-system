const organizationService = require("../services/organizationService");

/*
|--------------------------------------------------------------------------
| Create Organization Controller
|--------------------------------------------------------------------------
| Handles organization creation requests.
*/

const createOrganization = async (req, res, next) => {
  try {
    // Extract organization name from request body
    const { name } = req.body;

    // Call service layer
    const result = await organizationService.createOrganization(name);

    // Send success response
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

/*
|--------------------------------------------------------------------------
| Get All Organizations Controller
|--------------------------------------------------------------------------
| Returns all organizations.
*/

const getAllOrganizations = async (req, res, next) => {
  try {
    // Call service layer
    const result = await organizationService.getAllOrganizations();

    // Send success response
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
const getPublicOrganizations = async (req, res, next) => {
  try {
    const result = await organizationService.getPublicOrganizations();

    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
module.exports = {
  createOrganization,
  getAllOrganizations,
  getPublicOrganizations,
};
