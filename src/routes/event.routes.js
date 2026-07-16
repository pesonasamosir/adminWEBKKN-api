const express = require("express");
const service = require("../services/event.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { eventSchema, eventUpdateSchema } = require("../validators/event.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["kategori", "village_id", "aktif"]);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", validate(eventSchema), ctrl.create);
router.put("/:id", validate(eventUpdateSchema), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;
