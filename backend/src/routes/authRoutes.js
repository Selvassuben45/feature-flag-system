const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");

/*
|--------------------------------------------------------------------------
| Super Admin Login
|--------------------------------------------------------------------------
| POST /api/auth/super-admin/login
*/

router.post("/super-admin/login", authController.superAdminLogin);
router.post("/signup", authController.signup);
/*
|--------------------------------------------------------------------------
| Organization Admin Login
|--------------------------------------------------------------------------
*/

router.post("/login", authController.login);
module.exports = router;
