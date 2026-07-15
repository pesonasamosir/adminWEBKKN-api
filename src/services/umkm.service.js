const createCrudService = require("./crudFactory.service");

const fields = [
  "nama", "kategori", "deskripsi", "produk", "foto", "pemilik", "telepon",
  "instagram", "whatsapp", "alamat", "village_id", "aktif",
];

module.exports = createCrudService("umkm", fields, "id DESC", "UMKM");
