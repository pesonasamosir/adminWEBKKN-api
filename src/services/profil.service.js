const db = require("../lib/db");
const ApiError = require("../utils/ApiError");

/**
 * kecamatan_config & kecamatan_profil adalah tabel singleton (selalu 1 baris, id=1).
 * Jadi tidak pakai crudFactory biasa, cukup getFirst & updateFirst.
 */

async function getConfig() {
  const { rows } = await db.query("SELECT * FROM kecamatan_config ORDER BY id LIMIT 1");
  if (!rows[0]) throw new ApiError(404, "Konfigurasi kecamatan belum ada, jalankan seed data terlebih dahulu");
  return rows[0];
}

async function updateConfig(data) {
  const fields = [
    "nama", "tagline", "kabupaten", "provinsi", "alamat", "telepon", "email",
    "website", "jam_operasional", "koordinat_lat", "koordinat_lng",
    "facebook", "instagram", "youtube", "meta_desc",
  ];
  const cols = fields.filter((f) => data[f] !== undefined);
  if (!cols.length) throw new ApiError(400, "Tidak ada data untuk diupdate");

  const current = await getConfig();
  const values = cols.map((c) => data[c]);
  const setClause = cols.map((c, i) => `${c} = $${i + 1}`).join(", ");

  const { rows } = await db.query(
    `UPDATE kecamatan_config SET ${setClause} WHERE id = $${cols.length + 1} RETURNING *`,
    [...values, current.id]
  );
  return rows[0];
}

async function getProfil() {
  const { rows } = await db.query("SELECT * FROM kecamatan_profil ORDER BY id LIMIT 1");
  if (!rows[0]) throw new ApiError(404, "Profil kecamatan belum ada, jalankan seed data terlebih dahulu");
  return rows[0];
}

async function updateProfil(data) {
  const fields = [
    "sejarah", "visi", "misi", "penduduk", "kepala_keluarga", "luas_wilayah",
    "jumlah_desa", "rw", "rt", "pria", "wanita",
    "batas_utara", "batas_selatan", "batas_timur", "batas_barat",
  ];
  const cols = fields.filter((f) => data[f] !== undefined);
  if (!cols.length) throw new ApiError(400, "Tidak ada data untuk diupdate");

  const current = await getProfil();
  const values = cols.map((c) => {
    const v = data[c];
    return Array.isArray(v) ? JSON.stringify(v) : v;
  });
  const setClause = cols.map((c, i) => `${c} = $${i + 1}`).join(", ");

  const { rows } = await db.query(
    `UPDATE kecamatan_profil SET ${setClause} WHERE id = $${cols.length + 1} RETURNING *`,
    [...values, current.id]
  );
  return rows[0];
}

module.exports = { getConfig, updateConfig, getProfil, updateProfil };
