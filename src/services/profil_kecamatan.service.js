const createCrudService = require("./crudFactory.service");

const fields = [
  "nama",
  "tagline",
  "kabupaten",
  "provinsi",
  "alamat",
  "telepon",
  "email",
  "website",
  "jam_operasional",
  "latitude",
  "longitude",
  "sosmed_facebook",
  "sosmed_instagram",
  "sosmed_youtube",
  "meta_desc",
  "sejarah",
  "visi",
  "misi",
  "stat_penduduk",
  "stat_kepala_keluarga",
  "stat_luas_wilayah",
  "stat_jumlah_desa",
  "stat_rw",
  "stat_rt",
  "stat_pria",
  "stat_wanita",
  "batas_utara",
  "batas_selatan",
  "batas_timur",
  "batas_barat",
];

// Mengurutkan berdasarkan id ASC sebagai default
module.exports = createCrudService("profil_kecamatan", fields, "id ASC", "Profil Kecamatan");