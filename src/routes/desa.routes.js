const express = require("express");
const service = require("../services/desa.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const { desaSchema, desaUpdateSchema } = require("../validators/desa.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["aktif"]);

// Publik (dikonsumsi frontend/website utama)
router.get("/", ctrl.getAll);
router.get("/slug/:slug", ctrl.getBySlug);
router.get("/:id", ctrl.getById);

// Admin only
router.post("/", protect, authorize("admin", "editor"), validate(desaSchema), ctrl.create);
router.put("/:id", protect, authorize("admin", "editor"), validate(desaUpdateSchema), ctrl.update);
router.delete("/:id", protect, authorize("admin"), ctrl.remove);

module.exports = router;
