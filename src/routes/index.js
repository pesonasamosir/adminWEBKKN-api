const express = require("express");


const desaRoutes = require("./desa.routes");
const wisataRoutes = require("./wisata.routes");
const umkmRoutes = require("./umkm.routes");
const layananHukumRoutes = require("./layananHukum.routes");
const eventRoutes = require("./event.routes");
const pupukRoutes = require("./pupuk.routes");
const galeriRoutes = require("./galeri.routes");
const strukturRoutes = require("./struktur.routes");
const profilKecamatanRoutes = require("./profil_kecamatan.route");
const komentarRoutes = require("./komentar.route");

const router = express.Router();

router.get("/health", (req, res) => res.status(200).json({ success: true, message: "API sehat" }));

router.use("/desa", desaRoutes);
router.use("/wisata", wisataRoutes);
router.use("/umkm", umkmRoutes);
router.use("/layananHukum", layananHukumRoutes);
router.use("/event", eventRoutes);
router.use("/pupuk", pupukRoutes);
router.use("/galeri", galeriRoutes);
router.use("/struktur", strukturRoutes);
router.use("/profil-kecamatan", profilKecamatanRoutes);
router.use("/komentar", komentarRoutes);

module.exports = router;
