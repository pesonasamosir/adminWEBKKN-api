const express = require("express");
const service = require("../services/berita.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const { beritaSchema, beritaUpdateSchema } = require("../validators/berita.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["kategori", "village_id", "status", "featured"]);

router.get("/", ctrl.getAll);
router.get("/slug/:slug", ctrl.getBySlug);
router.get("/:id", ctrl.getById);

router.post("/", protect, authorize("admin", "editor"), validate(beritaSchema), ctrl.create);
router.put("/:id", protect, authorize("admin", "editor"), validate(beritaUpdateSchema), ctrl.update);
router.delete("/:id", protect, authorize("admin"), ctrl.remove);

module.exports = router;
