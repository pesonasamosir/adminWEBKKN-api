const createCrudService = require("./crudFactory.service");

const fields = ["judul", "deskripsi", "foto", "village_id", "kategori", "aktif"];

module.exports = createCrudService("budaya", fields, "id DESC", "Budaya");
