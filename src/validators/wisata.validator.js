const { z } = require("zod");

const wisataSchema = z.object({
  slug: z.string().min(2).max(150),
  nama: z.string().min(3).max(200),
  kategori: z.enum(["Alam", "Budaya", "Kuliner", "Air", "Religi"]),
  deskripsi: z.string().optional(),
  foto: z.string().url().optional().or(z.literal("")),
  galeri: z.array(z.string().url()).optional(),
  jam_buka: z.string().optional(),
  tiket: z.string().optional(),
  fasilitas: z.array(z.string()).optional(),
  lokasi: z.string().optional(),
  koordinat_lat: z.coerce.number().optional(),
  koordinat_lng: z.coerce.number().optional(),
  rating: z.coerce.number().min(0).max(5).optional(),
  featured: z.coerce.boolean().optional(),
  aktif: z.coerce.boolean().optional(),
  village_id: z.coerce.number().int().nullable().optional(),
});

const wisataUpdateSchema = wisataSchema.partial();

module.exports = { wisataSchema, wisataUpdateSchema };
