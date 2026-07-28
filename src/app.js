const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const rateLimit = require("express-rate-limit");

const config = require("./config");
const routes = require("./routes");
const notFoundMiddleware = require("./middleware/notFound.middleware");
const errorMiddleware = require("./middleware/error.middleware");
const identifyTenant = require("./middleware/tenant.middleware");

const app = express();

// Keamanan header dasar
app.use(helmet());

// CORS - hanya izinkan origin frontend yang terdaftar di .env
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || config.corsOrigin.includes("*") || config.corsOrigin.includes(origin)) {
        return callback(null, true);
      }

       try {
        const { hostname } = new URL(origin);
        const normalizedHost = hostname.toLowerCase();
        if (
          config.rootDomain &&
          (normalizedHost === config.rootDomain || normalizedHost.endsWith(`.${config.rootDomain}`))
        ) {
          return callback(null, true);
        }
      } catch (_error) {
        // Abaikan origin yang tidak valid dan jatuhkan ke error CORS standar.
      }

      return callback(new Error("Origin tidak diizinkan oleh kebijakan CORS"));
    },
    credentials: true,
  })
);

// Body parser
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(identifyTenant);

// Kompresi response
app.use(compression());

app.use("/api/tenant", require("./routes/tenant.route"));

// Logger request (hanya aktif di development)
if (config.nodeEnv === "development") {
  app.use(morgan("dev"));
}

// Rate limiter global, mencegah abuse endpoint publik (kontak, login, dsb)
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 menit
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Terlalu banyak request, coba lagi nanti." },
});
app.use("/api", globalLimiter);

// Rate limiter lebih ketat khusus login (anti brute-force)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Terlalu banyak percobaan login, coba lagi nanti." },
});
app.use("/api/v1/auth/login", authLimiter);

// Root
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Websitan Harian API aktif",
    docs: "/api/v1/health",
  });
});

// Routes utama
app.use("/api/v1", routes);

// 404 & error handler (harus di paling akhir)
app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
