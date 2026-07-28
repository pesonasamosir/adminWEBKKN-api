require("dotenv").config();

const required = ["DATABASE_URL"];
required.forEach((key) => {
  if (!process.env[key]) {
    // eslint-disable-next-line no-console
    console.warn(`[config] WARNING: environment variable ${key} belum di-set di .env`);
  }
});

module.exports = {
  port: parseInt(process.env.PORT, 10) || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET || "dev_secret_change_me",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  rootDomain: (process.env.ROOT_DOMAIN || "").trim().toLowerCase(),
  corsOrigin: (process.env.CORS_ORIGIN || "*")
    .split(",")
    .map((o) => o.trim()),
};
