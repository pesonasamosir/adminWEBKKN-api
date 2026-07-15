const express = require("express");
const service = require("../services/galeri.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const { galeriSchema, galeriUpdateSchema } = require("../validators/galeri.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["kategori", "village_id"]);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", protect, authorize("admin", "editor"), validate(galeriSchema), ctrl.create);
router.put("/:id", protect, authorize("admin", "editor"), validate(galeriUpdateSchema), ctrl.update);
router.delete("/:id", protect, authorize("admin"), ctrl.remove);

module.exports = router;
