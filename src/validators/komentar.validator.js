const { z } = require("zod");

const komentarSchema = z.object({
  post_slug: z.string().min(1, "Post slug tidak boleh kosong").max(255),
  nama: z.string().min(2, "Nama minimal 2 karakter").max(100),
  pesan: z.string().min(3, "Pesan minimal 3 karakter"),
  suka: z.coerce.number().int().nonnegative().optional(),
});

const komentarUpdateSchema = komentarSchema.partial();

module.exports = { komentarSchema, komentarUpdateSchema };