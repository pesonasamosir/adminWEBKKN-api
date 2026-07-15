const { z } = require("zod");

// Dipakai publik (form kontak di landing page)
const kontakCreateSchema = z.object({
  nama: z.string().min(3).max(150),
  email: z.string().email("Format email tidak valid"),
  telepon: z.string().min(8).max(50).optional().or(z.literal("")),
  subjek: z.string().min(3).max(255),
  pesan: z.string().min(5),
});

const kontakUpdateSchema = z.object({
  dibaca: z.coerce.boolean(),
});

module.exports = { kontakCreateSchema, kontakUpdateSchema };
