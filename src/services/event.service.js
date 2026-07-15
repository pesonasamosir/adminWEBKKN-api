const createCrudService = require("./crudFactory.service");

const fields = [
  "judul", "kategori", "deskripsi", "tanggal_mulai", "tanggal_selesai",
  "lokasi", "warna", "village_id", "aktif",
];

module.exports = createCrudService("event", fields, "tanggal_mulai ASC", "Event");
