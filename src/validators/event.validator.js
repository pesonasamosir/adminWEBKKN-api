const { z } = require("zod");

const eventSchema = z.object({
  judul: z.string().min(3).max(255),
  kategori: z.enum(["Festival", "Budaya", "Olahraga", "Pasar", "Pemerintahan"]),
  deskripsi: z.string().optional(),
  tanggal_mulai: z.string(),
  tanggal_selesai: z.string(),
  lokasi: z.string().optional(),
  warna: z.string().optional(),
  village_id: z.coerce.number().int().nullable().optional(),
  aktif: z.coerce.boolean().optional(),
});

const eventUpdateSchema = eventSchema.partial();

module.exports = { eventSchema, eventUpdateSchema };
