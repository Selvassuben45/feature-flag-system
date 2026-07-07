const express = require("express");

const featureController = require("../controllers/featureController");

const authenticate = require("../middlewares/authMiddleware");

const authorize = require("../middlewares/roleMiddleware");

const ROLES = require("../constants/roles");

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Feature Routes
|--------------------------------------------------------------------------
| Only Organization Admins can manage feature flags.
*/

router.post(
  "/",
  authenticate,
  authorize(ROLES.ADMIN),
  featureController.createFeature,
);

router.get(
  "/",
  authenticate,
  authorize(ROLES.ADMIN),
  featureController.getFeatures,
);

/*
|--------------------------------------------------------------------------
| Update Feature
|--------------------------------------------------------------------------
*/

router.put(
  "/:id",
  authenticate,
  authorize(ROLES.ADMIN),
  featureController.updateFeature,
);
/*
|--------------------------------------------------------------------------
| Delete Feature
|--------------------------------------------------------------------------
*/

router.delete(
  "/:id",
  authenticate,
  authorize(ROLES.ADMIN),
  featureController.deleteFeature,
);

/*
|--------------------------------------------------------------------------
| Check Feature
|--------------------------------------------------------------------------
| Public endpoint for end users.
*/

router.post("/check", featureController.checkFeature);
module.exports = router;
