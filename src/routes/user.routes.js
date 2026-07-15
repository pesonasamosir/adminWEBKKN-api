const express = require("express");
const userController = require("../controllers/user.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const {
  changePasswordSchema,
  updateProfileSchema,
} = require("../validators/auth.validator");

const router = express.Router();

// ProfilSaya: user yang sedang login
router.put("/me", protect, validate(updateProfileSchema), userController.updateMyProfile);
router.put(
  "/me/password",
  protect,
  validate(changePasswordSchema),
  userController.changeMyPassword
);

// Manajemen user, admin only
router.get("/", protect, authorize("admin"), userController.getAll);
router.get("/:id", protect, authorize("admin"), userController.getById);
router.delete("/:id", protect, authorize("admin"), userController.remove);

module.exports = router;
