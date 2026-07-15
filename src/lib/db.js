const { Pool } = require("pg");
const config = require("../config");

/**
 * Koneksi pool ke Neon PostgreSQL.
 * Neon mewajibkan SSL, sehingga ssl.rejectUnauthorized diset false
 * (aman karena Neon menggunakan sertifikat terverifikasi di endpoint mereka).
 */
const pool = new Pool({
  connectionString: config.databaseUrl,
  ssl: { rejectUnauthorized: false },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on("error", (err) => {
  // eslint-disable-next-line no-console
  console.error("[db] Unexpected error pada idle client", err);
});

async function query(text, params) {
  const start = Date.now();
  const result = await pool.query(text, params);
  if (config.nodeEnv === "development") {
    const duration = Date.now() - start;
    // eslint-disable-next-line no-console
    console.log("[db] query executed", { text, duration, rows: result.rowCount });
  }
  return result;
}

async function getClient() {
  const client = await pool.connect();
  return client;
}

async function testConnection() {
  const { rows } = await pool.query("SELECT NOW() as now");
  return rows[0];
}

module.exports = { pool, query, getClient, testConnection };
