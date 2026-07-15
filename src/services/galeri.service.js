const createCrudService = require("./crudFactory.service");

const fields = ["foto", "judul", "kategori", "village_id"];

module.exports = createCrudService("galeri", fields, "id DESC", "Galeri");
