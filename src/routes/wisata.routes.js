const express = require("express");
const service = require("../services/wisata.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const { wisataSchema, wisataUpdateSchema } = require("../validators/wisata.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["kategori", "village_id", "featured", "aktif"]);

router.get("/", ctrl.getAll);
router.get("/slug/:slug", ctrl.getBySlug);
router.get("/:id", ctrl.getById);

router.post("/", protect, authorize("admin", "editor"), validate(wisataSchema), ctrl.create);
router.put("/:id", protect, authorize("admin", "editor"), validate(wisataUpdateSchema), ctrl.update);
router.delete("/:id", protect, authorize("admin"), ctrl.remove);

module.exports = router;
