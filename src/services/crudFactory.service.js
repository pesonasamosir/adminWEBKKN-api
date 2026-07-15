const db = require("../lib/db");
const ApiError = require("../utils/ApiError");

/**
 * Factory generik untuk operasi CRUD dasar terhadap satu tabel.
 * Dipakai oleh resource yang polanya seragam (desa, wisata, umkm, berita, dll)
 * supaya tidak menulis ulang query SQL yang sama di banyak file.
 *
 * @param {string} table - nama tabel di database
 * @param {string[]} fields - daftar kolom yang boleh diisi lewat create/update
 * @param {string} orderBy - default ORDER BY, contoh: "id DESC"
 * @param {string} label - label untuk pesan error, contoh: "Desa"
 */
function createCrudService(table, fields, orderBy = "id DESC", label = table) {
  /** Ubah nilai object/array menjadi JSON string agar cocok dengan kolom JSONB */
  const normalize = (value) => {
    if (Array.isArray(value) || (typeof value === "object" && value !== null)) {
      return JSON.stringify(value);
    }
    return value;
  };

  return {
    async getAll(filters = {}) {
      const conditions = [];
      const values = [];
      let idx = 1;

      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          conditions.push(`${key} = $${idx}`);
          values.push(value);
          idx += 1;
        }
      });

      const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
      const { rows } = await db.query(
        `SELECT * FROM ${table} ${whereClause} ORDER BY ${orderBy}`,
        values
      );
      return rows;
    },

    async getById(id) {
      const { rows } = await db.query(`SELECT * FROM ${table} WHERE id = $1`, [id]);
      if (!rows[0]) throw new ApiError(404, `${label} dengan id ${id} tidak ditemukan`);
      return rows[0];
    },

    async getBySlug(slug) {
      const { rows } = await db.query(`SELECT * FROM ${table} WHERE slug = $1`, [slug]);
      if (!rows[0]) throw new ApiError(404, `${label} dengan slug '${slug}' tidak ditemukan`);
      return rows[0];
    },

    async create(data) {
      const cols = fields.filter((f) => data[f] !== undefined);
      if (!cols.length) throw new ApiError(400, "Tidak ada data valid untuk disimpan");

      const values = cols.map((c) => normalize(data[c]));
      const placeholders = cols.map((_, i) => `$${i + 1}`);

      const { rows } = await db.query(
        `INSERT INTO ${table} (${cols.join(", ")}) VALUES (${placeholders.join(", ")}) RETURNING *`,
        values
      );
      return rows[0];
    },

    async update(id, data) {
      const cols = fields.filter((f) => data[f] !== undefined);
      if (!cols.length) throw new ApiError(400, "Tidak ada data valid untuk diupdate");

      const values = cols.map((c) => normalize(data[c]));
      const setClause = cols.map((c, i) => `${c} = $${i + 1}`).join(", ");

      const { rows } = await db.query(
        `UPDATE ${table} SET ${setClause} WHERE id = $${cols.length + 1} RETURNING *`,
        [...values, id]
      );
      if (!rows[0]) throw new ApiError(404, `${label} dengan id ${id} tidak ditemukan`);
      return rows[0];
    },

    async remove(id) {
      const { rows } = await db.query(`DELETE FROM ${table} WHERE id = $1 RETURNING id`, [id]);
      if (!rows[0]) throw new ApiError(404, `${label} dengan id ${id} tidak ditemukan`);
      return rows[0];
    },
  };
}

module.exports = createCrudService;
