const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const userService = require("../services/user.service");

const getAll = asyncHandler(async (req, res) => {
  const users = await userService.getAll();
  res.status(200).json(new ApiResponse(200, users, "Daftar user berhasil diambil"));
});

const getById = asyncHandler(async (req, res) => {
  const user = await userService.findById(req.params.id);
  res.status(200).json(new ApiResponse(200, user, "Data user berhasil diambil"));
});

const remove = asyncHandler(async (req, res) => {
  await userService.remove(req.params.id);
  res.status(200).json(new ApiResponse(200, null, "User berhasil dihapus"));
});

/** ProfilSaya: user yang login mengubah data dirinya sendiri */
const updateMyProfile = asyncHandler(async (req, res) => {
  const updated = await userService.updateProfile(req.user.id, req.body);
  res.status(200).json(new ApiResponse(200, updated, "Profil berhasil diperbarui"));
});

const changeMyPassword = asyncHandler(async (req, res) => {
  const { password_lama, password_baru } = req.body;
  await userService.changePassword(req.user.id, password_lama, password_baru);
  res.status(200).json(new ApiResponse(200, null, "Password berhasil diubah"));
});

module.exports = { getAll, getById, remove, updateMyProfile, changeMyPassword };
