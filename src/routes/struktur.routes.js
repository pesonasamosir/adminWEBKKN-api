const express = require("express");
const service = require("../services/struktur.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { protect, authorize } = require("../middleware/auth.middleware");
const { strukturSchema, strukturUpdateSchema } = require("../validators/struktur.validator");

const router = express.Router();
const ctrl = createCrudController(service, []);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", protect, authorize("admin", "editor"), validate(strukturSchema), ctrl.create);
router.put("/:id", protect, authorize("admin", "editor"), validate(strukturUpdateSchema), ctrl.update);
router.delete("/:id", protect, authorize("admin"), ctrl.remove);

module.exports = router;
