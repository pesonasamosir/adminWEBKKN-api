const createCrudService = require("./crudFactory.service");

const fields = [
  "slug", "judul", "kategori", "ringkasan", "isi", "foto", "penulis",
  "tanggal", "status", "featured", "village_id",
];

module.exports = createCrudService("berita", fields, "tanggal DESC", "Berita");
