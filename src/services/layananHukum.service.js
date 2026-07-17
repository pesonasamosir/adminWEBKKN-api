const createCrudService = require("./crudFactory.service");

const fields = [
  "nama_firma",
  "foto",
  "deskripsi",
  "alamat",
  "link_gmaps",
  "no_hp",
  "email",
  "jam_operasional",
  "bidang_layanan",
  "nama_advokat",
  "persyaratan_konsultasi",
  "aktif",
];

module.exports = createCrudService(
  "layanan_hukum",
  fields,
  "nama_firma ASC",
  "Layanan Hukum"
);