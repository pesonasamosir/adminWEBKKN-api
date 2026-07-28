const express = require("express");
const router = express.Router();

// Endpoint untuk Frontend Desa mendapatkan konfigurasinya sendiri berdasarkan Subdomain
router.get("/current", (req, res) => {
  if (!req.tenant) {
    return res.status(400).json({
      success: false,
      message: "Request bukan berasal dari subdomain desa yang valid.",
    });
  }

  // Mengembalikan data desa (nama, foto, banner, pengurus, warna_primer, dll)
  res.json({
    success: true,
    data: req.tenant,
  });
});

module.exports = router;