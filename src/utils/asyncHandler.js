/**
 * Membungkus async controller agar error otomatis dilempar ke error middleware,
 * tanpa perlu try/catch berulang di setiap controller.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
