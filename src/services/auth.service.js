const bcrypt = require("bcryptjs");
const ApiError = require("../utils/ApiError");
const { signToken } = require("../utils/jwt");
const userService = require("./user.service");

async function login(identifier, password) {
  const user = await userService.findByIdentifier(identifier);
  if (!user) throw new ApiError(401, "Username/email atau password salah");

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) throw new ApiError(401, "Username/email atau password salah");

  const token = signToken({ id: user.id, role: user.role });

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      nama: user.nama,
      role: user.role,
    },
  };
}

module.exports = { login };
