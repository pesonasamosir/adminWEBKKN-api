const express = require("express");
const service = require("../services/profil_kecamatan.service");
const createCrudController = require("../controllers/crudFactory.controller");
const validate = require("../middleware/validate.middleware");
const { profilKecamatanSchema, profilKecamatanUpdateSchema } = require("../validators/profil_kecamatan.validator");

const router = express.Router();

// Array berisi field yang diizinkan untuk di-filter melalui query params (?kabupaten=...&provinsi=...)
const filterableFields = ["kabupaten", "provinsi"];
const ctrl = createCrudController(service, filterableFields);

router.get("/", ctrl.getAll);
router.get("/:id", ctrl.getById);

router.post("/", validate(profilKecamatanSchema), ctrl.create);
router.put("/:id", validate(profilKecamatanUpdateSchema), ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;