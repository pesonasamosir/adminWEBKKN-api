const express = require("express");
const service = require("../services/pupuk.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { pupukSchema, pupukUpdateSchema } = require("../validators/pupuk.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["kategori", "ketersediaan", "subsidi", "aktif"]);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", validate(pupukSchema), ctrl.create);
router.put("/:id", validate(pupukUpdateSchema), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;
