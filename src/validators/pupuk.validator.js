const { z } = require("zod");

const pupukSchema = z.object({
  nama: z.string().min(3).max(200),
  kategori: z.enum(["Organik", "Kimia", "Hayati", "Subsidi"]),
  merek: z.string().optional(),
  deskripsi: z.string().optional(),
  kegunaan: z.array(z.string()).optional(),
  panduan: z.string().optional(),
  dosis: z.string().optional(),
  foto: z.string().url().optional().or(z.literal("")),
  harga: z.string().optional(),
  ketersediaan: z.enum(["tersedia", "habis", "terbatas"]).default("tersedia"),
  subsidi: z.coerce.boolean().optional(),
  aktif: z.coerce.boolean().optional(),
});

const pupukUpdateSchema = pupukSchema.partial();

module.exports = { pupukSchema, pupukUpdateSchema };
