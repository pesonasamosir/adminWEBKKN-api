const express = require("express");
const service = require("../services/kontak.service");
const createCrudController = require("../controllers/crudFactory.controller");
const kontakController = require("../controllers/kontak.controller");
const validate = require("../middleware/validate.middleware");
const { kontakCreateSchema } = require("../validators/kontak.validator");

const router = express.Router();
const ctrl = createCrudController(service, ["dibaca"]);

// Publik: pengunjung website mengirim pesan lewat form kontak
router.post("/", validate(kontakCreateSchema), kontakController.submitPublic);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);
router.patch("/:id/read", kontakController.markAsRead);
router.delete("/:id", ctrl.remove);

module.exports = router;
