const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const profilService = require("../services/profil.service");

const getConfig = asyncHandler(async (req, res) => {
  const data = await profilService.getConfig();
  res.status(200).json(new ApiResponse(200, data, "Konfigurasi kecamatan berhasil diambil"));
});

const updateConfig = asyncHandler(async (req, res) => {
  const data = await profilService.updateConfig(req.body);
  res.status(200).json(new ApiResponse(200, data, "Konfigurasi kecamatan berhasil diperbarui"));
});

const getProfil = asyncHandler(async (req, res) => {
  const data = await profilService.getProfil();
  res.status(200).json(new ApiResponse(200, data, "Profil kecamatan berhasil diambil"));
});

const updateProfil = asyncHandler(async (req, res) => {
  const data = await profilService.updateProfil(req.body);
  res.status(200).json(new ApiResponse(200, data, "Profil kecamatan berhasil diperbarui"));
});

module.exports = { getConfig, updateConfig, getProfil, updateProfil };
