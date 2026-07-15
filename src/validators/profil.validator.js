const { z } = require("zod");

const kecamatanConfigSchema = z.object({
  nama: z.string().min(3).optional(),
  tagline: z.string().optional(),
  kabupaten: z.string().optional(),
  provinsi: z.string().optional(),
  alamat: z.string().optional(),
  telepon: z.string().optional(),
  email: z.string().email().optional(),
  website: z.string().optional(),
  jam_operasional: z.string().optional(),
  koordinat_lat: z.coerce.number().optional(),
  koordinat_lng: z.coerce.number().optional(),
  facebook: z.string().optional(),
  instagram: z.string().optional(),
  youtube: z.string().optional(),
  meta_desc: z.string().optional(),
});

const kecamatanProfilSchema = z.object({
  sejarah: z.string().optional(),
  visi: z.string().optional(),
  misi: z.array(z.string()).optional(),
  penduduk: z.coerce.number().int().optional(),
  kepala_keluarga: z.coerce.number().int().optional(),
  luas_wilayah: z.string().optional(),
  jumlah_desa: z.coerce.number().int().optional(),
  rw: z.coerce.number().int().optional(),
  rt: z.coerce.number().int().optional(),
  pria: z.coerce.number().int().optional(),
  wanita: z.coerce.number().int().optional(),
  batas_utara: z.string().optional(),
  batas_selatan: z.string().optional(),
  batas_timur: z.string().optional(),
  batas_barat: z.string().optional(),
});

module.exports = { kecamatanConfigSchema, kecamatanProfilSchema };
