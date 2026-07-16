const express = require("express");
const service = require("../services/wisata.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { wisataSchema, wisataUpdateSchema } = require("../validators/wisata.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["kategori", "village_id", "featured", "aktif"]);

router.get("/", ctrl.getAll);
router.get("/slug/:slug", ctrl.getBySlug);
router.get("/:id", ctrl.getById);

router.post("/", validate(wisataSchema), ctrl.create);
router.put("/:id", validate(wisataUpdateSchema), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;
