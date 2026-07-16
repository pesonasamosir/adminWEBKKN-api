const express = require("express");
const service = require("../services/struktur.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { strukturSchema, strukturUpdateSchema } = require("../validators/struktur.validator");

const router = express.Router();
const ctrl = createCrudController(service, []);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", validate(strukturSchema), ctrl.create);
router.put("/:id", validate(strukturUpdateSchema), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;
