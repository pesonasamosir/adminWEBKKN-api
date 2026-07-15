const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/ApiError");
const { verifyToken } = require("../utils/jwt");
const db = require("../lib/db");

/**
 * Memastikan request memiliki JWT valid pada header Authorization: Bearer <token>.
 * User yang login akan tersedia di req.user.
 */
const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new ApiError(401, "Akses ditolak. Token tidak ditemukan.");
  }

  const token = authHeader.split(" ")[1];

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch (err) {
    throw new ApiError(401, "Token tidak valid atau sudah kedaluwarsa.");
  }

  const { rows } = await db.query(
    "SELECT id, username, email, nama, role FROM users WHERE id = $1",
    [decoded.id]
  );

  if (!rows[0]) {
    throw new ApiError(401, "User pemilik token ini tidak ditemukan.");
  }

  req.user = rows[0];
  next();
});

/**
 * Membatasi akses hanya untuk role tertentu, contoh: authorize("admin")
 */
const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    throw new ApiError(403, "Anda tidak memiliki izin untuk mengakses resource ini.");
  }
  next();
};

module.exports = { protect, authorize };
