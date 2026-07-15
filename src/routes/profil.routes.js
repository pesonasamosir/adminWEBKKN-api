const express = require("express");
const profilController = require("../controllers/profil.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const {
  kecamatanConfigSchema,
  kecamatanProfilSchema,
} = require("../validators/profil.validator");

const router = express.Router();

// Publik: identitas & kontak kecamatan (header/footer website)
router.get("/config", profilController.getConfig);
// Publik: sejarah, visi-misi, statistik kecamatan
router.get("/", profilController.getProfil);

// Admin only: update pengaturan
router.put(
  "/config",
  protect,
  authorize("admin"),
  validate(kecamatanConfigSchema),
  profilController.updateConfig
);
router.put(
  "/",
  protect,
  authorize("admin"),
  validate(kecamatanProfilSchema),
  profilController.updateProfil
);

module.exports = router;
