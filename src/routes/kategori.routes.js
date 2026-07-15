const express = require("express");
const ApiResponse = require("../utils/ApiResponse");

const router = express.Router();

/**
 * Kategori bersifat statis (bukan tabel terpisah di DB, mengikuti mockData asli).
 * Kalau ke depan mau dikelola dinamis, tinggal buat tabel "kategori" + crudFactory
 * seperti resource lain.
 */
const KATEGORI = {
  berita: ["Umum", "Wisata", "UMKM", "Budaya", "Kesehatan", "Pertanian", "Pemerintahan"],
  wisata: ["Alam", "Budaya", "Kuliner", "Air", "Religi"],
  umkm: ["Kuliner", "Kerajinan", "Pertanian", "Jasa", "Fashion"],
  pupuk: ["Organik", "Kimia", "Hayati", "Subsidi"],
  event: ["Festival", "Budaya", "Olahraga", "Pasar", "Pemerintahan"],
  galeri: ["Wisata", "Budaya", "UMKM", "Kegiatan Desa", "Event"],
};

router.get("/", (req, res) => {
  res.status(200).json(new ApiResponse(200, KATEGORI, "Daftar kategori berhasil diambil"));
});

module.exports = router;
