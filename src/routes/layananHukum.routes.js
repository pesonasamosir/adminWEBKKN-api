const express = require("express");
const service = require("../services/layananHukum.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const {
  layananHukumSchema,
  layananHukumUpdateSchema,
} = require("../validators/layananHukum.validator");

const router = express.Router();

const ctrl = createCrudController(service, ["bidang_layanan", "aktif"]);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", validate(layananHukumSchema), ctrl.create);
router.put("/:id", validate(layananHukumUpdateSchema), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;