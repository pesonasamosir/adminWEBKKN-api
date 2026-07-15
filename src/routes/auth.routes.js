const express = require("express");
const authController = require("../controllers/auth.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const { loginSchema, registerSchema } = require("../validators/auth.validator");

const router = express.Router();

router.post("/login", validate(loginSchema), authController.login);

// Hanya admin yang bisa membuat akun admin/editor baru
router.post(
  "/register",
  protect,
  authorize("admin"),
  validate(registerSchema),
  authController.register
);

router.get("/me", protect, authController.me);

module.exports = router;
