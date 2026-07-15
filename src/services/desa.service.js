const createCrudService = require("./crudFactory.service");

const fields = [
  "slug", "nama", "foto", "banner", "deskripsi", "kepala_desa", "sekretaris",
  "penduduk", "luas_wilayah", "rt", "rw", "sejarah", "visi", "misi", "aktif",
];

module.exports = createCrudService("desa", fields, "id ASC", "Desa");
