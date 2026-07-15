const express = require("express");

const authRoutes = require("./auth.routes");
const userRoutes = require("./user.routes");
const desaRoutes = require("./desa.routes");
const wisataRoutes = require("./wisata.routes");
const umkmRoutes = require("./umkm.routes");
const beritaRoutes = require("./berita.routes");
const eventRoutes = require("./event.routes");
const pupukRoutes = require("./pupuk.routes");
const budayaRoutes = require("./budaya.routes");
const galeriRoutes = require("./galeri.routes");
const strukturRoutes = require("./struktur.routes");
const kontakRoutes = require("./kontak.routes");
const profilRoutes = require("./profil.routes");
const kategoriRoutes = require("./kategori.routes");

const router = express.Router();

router.get("/health", (req, res) => res.status(200).json({ success: true, message: "API sehat" }));

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/desa", desaRoutes);
router.use("/wisata", wisataRoutes);
router.use("/umkm", umkmRoutes);
router.use("/berita", beritaRoutes);
router.use("/event", eventRoutes);
router.use("/pupuk", pupukRoutes);
router.use("/budaya", budayaRoutes);
router.use("/galeri", galeriRoutes);
router.use("/struktur", strukturRoutes);
router.use("/kontak", kontakRoutes);
router.use("/profil", profilRoutes);
router.use("/kategori", kategoriRoutes);

module.exports = router;
