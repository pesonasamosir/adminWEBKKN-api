const ApiError = require("../utils/ApiError");

/**
 * Middleware validasi generik berbasis Zod.
 * Gunakan: validate(schema) dimana schema divalidasi terhadap req.body
 */
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    return next(new ApiError(400, "Validasi input gagal", errors));
  }

  req.body = result.data;
  next();
};

module.exports = validate;
