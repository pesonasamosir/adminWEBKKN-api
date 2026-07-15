const { z } = require("zod");

const desaSchema = z.object({
  slug: z.string().min(2, "Slug minimal 2 karakter").max(100),
  nama: z.string().min(3, "Nama desa minimal 3 karakter").max(150),
  foto: z.string().url("URL foto tidak valid").optional().or(z.literal("")),
  banner: z.string().url("URL banner tidak valid").optional().or(z.literal("")),
  deskripsi: z.string().optional(),
  kepala_desa: z.string().optional(),
  sekretaris: z.string().optional(),
  penduduk: z.coerce.number().int().nonnegative().optional(),
  luas_wilayah: z.string().optional(),
  rt: z.coerce.number().int().nonnegative().optional(),
  rw: z.coerce.number().int().nonnegative().optional(),
  sejarah: z.string().optional(),
  visi: z.string().optional(),
  misi: z.array(z.string()).optional(),
  aktif: z.coerce.boolean().optional(),
});

const desaUpdateSchema = desaSchema.partial();

module.exports = { desaSchema, desaUpdateSchema };
