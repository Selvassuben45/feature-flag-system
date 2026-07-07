const featureService = require("../services/featureService");

/*
|--------------------------------------------------------------------------
| Create Feature Controller
|--------------------------------------------------------------------------
| Handles feature creation requests.
*/

const createFeature = async (req, res, next) => {
  try {
    const { featureKey, enabled } = req.body;

    // organizationId comes from the authenticated user (JWT)
    const organizationId = req.user.organizationId;

    const result = await featureService.createFeature({
      organizationId,
      featureKey,
      enabled,
    });

    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

/*
|--------------------------------------------------------------------------
| Get Features Controller
|--------------------------------------------------------------------------
| Returns all features of the logged-in organization.
*/

const getFeatures = async (req, res, next) => {
  try {
    const organizationId = req.user.organizationId;

    const result = await featureService.getFeatures(organizationId);

    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

/*
|--------------------------------------------------------------------------
| Update Feature Controller
|--------------------------------------------------------------------------
| Updates a feature flag.
*/

const updateFeature = async (req, res, next) => {
  try {
    const id = req.params.id;

    const organizationId = req.user.organizationId;

    const { featureKey, enabled } = req.body;

    const result = await featureService.updateFeature({
      id,
      organizationId,
      featureKey,
      enabled,
    });

    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
/*
|--------------------------------------------------------------------------
| Delete Feature Controller
|--------------------------------------------------------------------------
| Deletes a feature.
*/

const deleteFeature = async (req, res, next) => {
  try {
    const id = req.params.id;

    const organizationId = req.user.organizationId;

    const result = await featureService.deleteFeature({
      id,
      organizationId,
    });

    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

/*
|--------------------------------------------------------------------------
| Check Feature Controller
|--------------------------------------------------------------------------
*/

const checkFeature = async (req, res, next) => {
  try {
    const { organizationName, featureKey } = req.body;
console.log(req.body);
    const result = await featureService.checkFeature({
      organizationName,
      featureKey,
    });
    return res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createFeature,
  getFeatures,
  updateFeature,
  deleteFeature,
  checkFeature,
};
