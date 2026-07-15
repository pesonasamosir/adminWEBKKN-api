const createCrudService = require("./crudFactory.service");

const fields = [
  "nama", "kategori", "merek", "deskripsi", "kegunaan", "panduan", "dosis",
  "foto", "harga", "ketersediaan", "subsidi", "aktif",
];

module.exports = createCrudService("pupuk", fields, "id DESC", "Pupuk");
