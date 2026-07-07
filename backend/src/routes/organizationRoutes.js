const express = require("express");

const organizationController = require("../controllers/organizationController");
const authenticate = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");
const ROLES = require("../constants/roles");

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Organization Routes
|--------------------------------------------------------------------------
| Base Route:
| /api/organizations
*/

/*
|--------------------------------------------------------------------------
| Create Organization
|--------------------------------------------------------------------------
| POST /api/organizations
| Access: SUPER_ADMIN
*/

router.post(
  "/",
  authenticate,
  authorize(ROLES.SUPER_ADMIN),
  organizationController.createOrganization,
);

/*
|--------------------------------------------------------------------------
| Get All Organizations
|--------------------------------------------------------------------------
| GET /api/organizations
| Access: SUPER_ADMIN
*/

router.get(
  "/",
  authenticate,
  authorize(ROLES.SUPER_ADMIN),
  organizationController.getAllOrganizations,
);
router.get("/public", organizationController.getPublicOrganizations);
module.exports = router;
