const { z } = require("zod");

const budayaSchema = z.object({
  judul: z.string().min(3).max(255),
  deskripsi: z.string().optional(),
  foto: z.string().url().optional().or(z.literal("")),
  village_id: z.coerce.number().int().nullable().optional(),
  kategori: z.string().optional(),
  aktif: z.coerce.boolean().optional(),
});

const budayaUpdateSchema = budayaSchema.partial();

module.exports = { budayaSchema, budayaUpdateSchema };
