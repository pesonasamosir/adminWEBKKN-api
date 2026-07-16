const express = require("express");
const service = require("../services/budaya.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { budayaSchema, budayaUpdateSchema } = require("../validators/budaya.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["kategori", "village_id", "aktif"]);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/",  validate(budayaSchema), ctrl.create);
router.put("/:id",  validate(budayaUpdateSchema), ctrl.update);
router.delete("/:id",  ctrl.remove);

module.exports = router;
