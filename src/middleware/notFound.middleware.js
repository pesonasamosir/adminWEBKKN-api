const ApiError = require("../utils/ApiError");

function notFoundMiddleware(req, res, next) {
  next(new ApiError(404, `Route tidak ditemukan - ${req.method} ${req.originalUrl}`));
}

module.exports = notFoundMiddleware;
