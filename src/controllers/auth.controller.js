const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const authService = require("../services/auth.service");
const userService = require("../services/user.service");

const login = asyncHandler(async (req, res) => {
  const { identifier, password } = req.body;
  const result = await authService.login(identifier, password);
  res.status(200).json(new ApiResponse(200, result, "Login berhasil"));
});

/** Hanya admin yang boleh membuat akun admin/editor baru (lihat routes) */
const register = asyncHandler(async (req, res) => {
  const user = await userService.create(req.body);
  res.status(201).json(new ApiResponse(201, user, "User berhasil didaftarkan"));
});

const me = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, req.user, "Data user saat ini"));
});

module.exports = { login, register, me };
