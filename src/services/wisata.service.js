const createCrudService = require("./crudFactory.service");

const fields = [
  "slug", "nama", "kategori", "deskripsi", "foto", "galeri", "jam_buka", "tiket",
  "fasilitas", "lokasi", "koordinat_lat", "koordinat_lng", "rating", "featured",
  "aktif", "village_id",
];

module.exports = createCrudService("wisata", fields, "id DESC", "Wisata");
