const createCrudService = require("./crudFactory.service");

const fields = ["nama", "jabatan", "foto", "periode"];

module.exports = createCrudService("struktur_organisasi", fields, "id ASC", "Struktur Organisasi");
