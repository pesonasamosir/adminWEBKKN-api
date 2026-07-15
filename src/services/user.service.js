const bcrypt = require("bcryptjs");
const db = require("../lib/db");
const ApiError = require("../utils/ApiError");

const SAFE_COLUMNS = "id, username, email, nama, role, created_at";

async function findByIdentifier(identifier) {
  const { rows } = await db.query(
    "SELECT * FROM users WHERE username = $1 OR email = $1",
    [identifier]
  );
  return rows[0] || null;
}

async function findById(id) {
  const { rows } = await db.query(`SELECT ${SAFE_COLUMNS} FROM users WHERE id = $1`, [id]);
  if (!rows[0]) throw new ApiError(404, "User tidak ditemukan");
  return rows[0];
}

async function getAll() {
  const { rows } = await db.query(`SELECT ${SAFE_COLUMNS} FROM users ORDER BY id ASC`);
  return rows;
}

async function create({ username, email, nama, password, role = "editor" }) {
  const existing = await findByIdentifier(username) || await findByIdentifier(email);
  if (existing) throw new ApiError(409, "Username atau email sudah terdaftar");

  const passwordHash = await bcrypt.hash(password, 10);
  const { rows } = await db.query(
    `INSERT INTO users (username, email, nama, password_hash, role)
     VALUES ($1, $2, $3, $4, $5) RETURNING ${SAFE_COLUMNS}`,
    [username, email, nama, passwordHash, role]
  );
  return rows[0];
}

async function updateProfile(id, data) {
  const fields = ["nama", "email", "username"];
  const cols = fields.filter((f) => data[f] !== undefined);
  if (!cols.length) throw new ApiError(400, "Tidak ada data untuk diupdate");

  const values = cols.map((c) => data[c]);
  const setClause = cols.map((c, i) => `${c} = $${i + 1}`).join(", ");

  const { rows } = await db.query(
    `UPDATE users SET ${setClause} WHERE id = $${cols.length + 1} RETURNING ${SAFE_COLUMNS}`,
    [...values, id]
  );
  if (!rows[0]) throw new ApiError(404, "User tidak ditemukan");
  return rows[0];
}

async function changePassword(id, passwordLama, passwordBaru) {
  const { rows } = await db.query("SELECT * FROM users WHERE id = $1", [id]);
  const user = rows[0];
  if (!user) throw new ApiError(404, "User tidak ditemukan");

  const match = await bcrypt.compare(passwordLama, user.password_hash);
  if (!match) throw new ApiError(400, "Password lama tidak sesuai");

  const newHash = await bcrypt.hash(passwordBaru, 10);
  await db.query("UPDATE users SET password_hash = $1 WHERE id = $2", [newHash, id]);
  return true;
}

async function remove(id) {
  const { rows } = await db.query("DELETE FROM users WHERE id = $1 RETURNING id", [id]);
  if (!rows[0]) throw new ApiError(404, "User tidak ditemukan");
  return rows[0];
}

module.exports = {
  findByIdentifier,
  findById,
  getAll,
  create,
  updateProfile,
  changePassword,
  remove,
};
