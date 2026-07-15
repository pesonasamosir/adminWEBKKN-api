const express = require("express");
const service = require("../services/umkm.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const { umkmSchema, umkmUpdateSchema } = require("../validators/umkm.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["kategori", "village_id", "aktif"]);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", protect, authorize("admin", "editor"), validate(umkmSchema), ctrl.create);
router.put("/:id", protect, authorize("admin", "editor"), validate(umkmUpdateSchema), ctrl.update);
router.delete("/:id", protect, authorize("admin"), ctrl.remove);

module.exports = router;
