const { z } = require("zod");

const beritaSchema = z.object({
  slug: z.string().min(2).max(200),
  judul: z.string().min(3).max(255),
  kategori: z.enum(["Umum", "Wisata", "UMKM", "Budaya", "Kesehatan", "Pertanian", "Pemerintahan"]),
  ringkasan: z.string().optional(),
  isi: z.string().optional(),
  foto: z.string().url().optional().or(z.literal("")),
  penulis: z.string().optional(),
  tanggal: z.string().optional(), // format YYYY-MM-DD
  status: z.enum(["published", "draft"]).default("draft"),
  featured: z.coerce.boolean().optional(),
  village_id: z.coerce.number().int().nullable().optional(),
});

const beritaUpdateSchema = beritaSchema.partial();

module.exports = { beritaSchema, beritaUpdateSchema };
