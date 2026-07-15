const ApiError = require("../utils/ApiError");
const config = require("../config");

/**
 * Error handler terpusat. Semua error (ApiError maupun error tak terduga)
 * akan diformat konsisten di sini.
 */
// eslint-disable-next-line no-unused-vars
function errorMiddleware(err, req, res, next) {
  let error = err;

  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || (error.name === "ValidationError" ? 400 : 500);
    const message = error.message || "Internal Server Error";
    error = new ApiError(statusCode, message, error.errors || [], err.stack);
  }

  // Error spesifik dari driver pg (unique violation, dsb)
  if (err.code === "23505") {
    error = new ApiError(409, "Data sudah ada (duplikat), periksa field unik seperti slug/email/username");
  }
  if (err.code === "23503") {
    error = new ApiError(400, "Referensi data tidak valid (foreign key), pastikan village_id/relasi lain benar");
  }

  const response = {
    success: false,
    statusCode: error.statusCode,
    message: error.message,
    errors: error.errors,
    ...(config.nodeEnv === "development" ? { stack: error.stack } : {}),
  };

  if (config.nodeEnv === "development") {
    // eslint-disable-next-line no-console
    console.error(error);
  }

  res.status(error.statusCode || 500).json(response);
}

module.exports = errorMiddleware;
