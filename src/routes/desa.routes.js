const express = require("express");
const service = require("../services/desa.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { desaSchema, desaUpdateSchema } = require("../validators/desa.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["aktif"]);

// Publik (dikonsumsi frontend/website utama)
router.get("/", ctrl.getAll);
router.get("/slug/:slug", ctrl.getBySlug);
router.get("/:id", ctrl.getById);

router.post("/",  validate(desaSchema), ctrl.create);
router.put("/:id",  validate(desaUpdateSchema), ctrl.update);
router.delete("/:id",  ctrl.remove);

module.exports = router;
