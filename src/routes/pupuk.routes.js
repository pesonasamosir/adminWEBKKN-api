const express = require("express");
const service = require("../services/pupuk.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const { pupukSchema, pupukUpdateSchema } = require("../validators/pupuk.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["kategori", "ketersediaan", "subsidi", "aktif"]);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", protect, authorize("admin", "editor"), validate(pupukSchema), ctrl.create);
router.put("/:id", protect, authorize("admin", "editor"), validate(pupukUpdateSchema), ctrl.update);
router.delete("/:id", protect, authorize("admin"), ctrl.remove);

module.exports = router;
