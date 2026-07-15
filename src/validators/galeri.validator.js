const { z } = require("zod");

const galeriSchema = z.object({
  foto: z.string().url("URL foto tidak valid"),
  judul: z.string().min(3).max(255),
  kategori: z.enum(["Wisata", "Budaya", "UMKM", "Kegiatan Desa", "Event"]),
  village_id: z.coerce.number().int().nullable().optional(),
});

const galeriUpdateSchema = galeriSchema.partial();

module.exports = { galeriSchema, galeriUpdateSchema };
