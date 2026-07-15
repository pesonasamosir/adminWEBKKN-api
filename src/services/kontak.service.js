const db = require("../lib/db");
const ApiError = require("../utils/ApiError");
const createCrudService = require("./crudFactory.service");

const fields = ["nama", "email", "telepon", "subjek", "pesan", "tanggal", "dibaca"];
const base = createCrudService("pesan_kontak", fields, "tanggal DESC, id DESC", "Pesan Kontak");

/** Tambahan khusus di luar CRUD generik: submit publik & tandai dibaca */
async function submitPublic({ nama, email, telepon, subjek, pesan }) {
  const { rows } = await db.query(
    `INSERT INTO pesan_kontak (nama, email, telepon, subjek, pesan, tanggal, dibaca)
     VALUES ($1, $2, $3, $4, $5, CURRENT_DATE, false) RETURNING *`,
    [nama, email, telepon || null, subjek, pesan]
  );
  return rows[0];
}

async function markAsRead(id) {
  const { rows } = await db.query(
    `UPDATE pesan_kontak SET dibaca = true WHERE id = $1 RETURNING *`,
    [id]
  );
  if (!rows[0]) throw new ApiError(404, `Pesan dengan id ${id} tidak ditemukan`);
  return rows[0];
}

module.exports = { ...base, submitPublic, markAsRead };
