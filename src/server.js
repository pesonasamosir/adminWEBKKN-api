const app = require("./app");
const config = require("./config");
const db = require("./lib/db");

async function startServer() {
  try {
    const { now } = await db.testConnection();
    // eslint-disable-next-line no-console
    console.log(`[db] Terkoneksi ke Neon PostgreSQL. Waktu server DB: ${now}`);

    app.listen(config.port, () => {
      // eslint-disable-next-line no-console
      console.log(`[server] Websitan Harian API berjalan di port ${config.port} (${config.nodeEnv})`);
      // eslint-disable-next-line no-console
      console.log(`[server] Base URL: http://localhost:${config.port}/api/v1`);
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("[server] Gagal terkoneksi ke database, server tidak dijalankan.", err.message);
    process.exit(1);
  }
}

process.on("unhandledRejection", (reason) => {
  // eslint-disable-next-line no-console
  console.error("[server] Unhandled Rejection:", reason);
});

process.on("uncaughtException", (err) => {
  // eslint-disable-next-line no-console
  console.error("[server] Uncaught Exception:", err);
  process.exit(1);
});

startServer();
