const createCrudService = require("./crudFactory.service");

// Disesuaikan dengan kolom tabel di PostgreSQL
const fields = [
  "id", 
  "nama", 
  "kategori", 
  "gambar", 
  "deskripsi_singkat", 
  "warna",
  "bahan", 
  "langkah", 
  "tips", 
  "sifat_fisik", 
  "sifat_kimia", 
  "sifat_fisiologis"
];

// Mengubah urutan default menjadi nama ASC atau id ASC, 
// karena id sekarang berupa string (bukan auto-increment integer)
module.exports = createCrudService("pupuk", fields, "nama ASC", "Pupuk");