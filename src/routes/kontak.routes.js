const express = require("express");
const service = require("../services/kontak.service");
const createCrudController = require("../controllers/crudFactory.controller");
const kontakController = require("../controllers/kontak.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const { kontakCreateSchema } = require("../validators/kontak.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["dibaca"]);

// Publik: pengunjung website mengirim pesan lewat form kontak
router.post("/", validate(kontakCreateSchema), kontakController.submitPublic);

// Admin only: kelola pesan masuk
router.get("/", protect, authorize("admin", "editor"), ctrl.getAll);
router.get("/:id", protect, authorize("admin", "editor"), ctrl.getById);
router.patch("/:id/read", protect, authorize("admin", "editor"), kontakController.markAsRead);
router.delete("/:id", protect, authorize("admin"), ctrl.remove);

module.exports = router;
