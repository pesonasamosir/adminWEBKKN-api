const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");
const kontakService = require("../services/kontak.service");

/** Endpoint publik: dipakai form kontak di landing page */
const submitPublic = asyncHandler(async (req, res) => {
  const data = await kontakService.submitPublic(req.body);
  res.status(201).json(new ApiResponse(201, data, "Pesan berhasil dikirim, terima kasih!"));
});

const markAsRead = asyncHandler(async (req, res) => {
  const data = await kontakService.markAsRead(req.params.id);
  res.status(200).json(new ApiResponse(200, data, "Pesan ditandai sudah dibaca"));
});

module.exports = { submitPublic, markAsRead };
