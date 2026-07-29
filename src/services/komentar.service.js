const createCrudService = require("./crudFactory.service");

const fields = ["post_slug", "nama", "pesan", "suka"];

module.exports = createCrudService("komentar", fields, "dibuat_pada DESC", "Komentar");