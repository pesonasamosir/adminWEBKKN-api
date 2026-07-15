/**
 * Custom error class agar semua error terstruktur (statusCode, message, errors[]).
 */
class ApiError extends Error {
  constructor(statusCode, message = "Terjadi kesalahan", errors = [], stack = "") {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.success = false;
    this.data = null;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

module.exports = ApiError;
