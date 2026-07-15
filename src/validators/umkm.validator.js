const { z } = require("zod");

const umkmSchema = z.object({
  nama: z.string().min(3).max(200),
  kategori: z.enum(["Kuliner", "Kerajinan", "Pertanian", "Jasa", "Fashion"]),
  deskripsi: z.string().optional(),
  produk: z.array(z.string()).optional(),
  foto: z.string().url().optional().or(z.literal("")),
  pemilik: z.string().optional(),
  telepon: z.string().optional(),
  instagram: z.string().optional(),
  whatsapp: z.string().optional(),
  alamat: z.string().optional(),
  village_id: z.coerce.number().int().nullable().optional(),
  aktif: z.coerce.boolean().optional(),
});

const umkmUpdateSchema = umkmSchema.partial();

module.exports = { umkmSchema, umkmUpdateSchema };
