const express = require("express");
const service = require("../services/komentar.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { komentarSchema, komentarUpdateSchema } = require("../validators/komentar.validator");

const router = express.Router();
// Memungkinkan filter komentar berdasarkan "post_slug" (contoh: /api/komentar?post_slug=home)
const ctrl = createCrudController(service, ["post_slug"]);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", validate(komentarSchema), ctrl.create);
router.put("/:id", validate(komentarUpdateSchema), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;