const { z } = require("zod");

const profilKecamatanSchema = z.object({
  nama: z.string().min(1).max(255),
  tagline: z.string().nullable().optional(),
  kabupaten: z.string().nullable().optional(),
  provinsi: z.string().nullable().optional(),
  alamat: z.string().nullable().optional(),
  telepon: z.string().nullable().optional(),
  email: z.string().email().nullable().optional(), // Opsional, divalidasi sebagai format email jika diisi
  website: z.string().nullable().optional(),
  jam_operasional: z.string().nullable().optional(),
  
  // Tipe Numeric
  latitude: z.coerce.number().nullable().optional(),
  longitude: z.coerce.number().nullable().optional(),
  
  // Sosmed
  sosmed_facebook: z.string().nullable().optional(),
  sosmed_instagram: z.string().nullable().optional(),
  sosmed_youtube: z.string().nullable().optional(),
  
  // Text area
  meta_desc: z.string().nullable().optional(),
  sejarah: z.string().nullable().optional(),
  visi: z.string().nullable().optional(),
  
  // Array
  misi: z.array(z.string()).nullable().optional(),
  
  // Statistik (Integer/String)
  stat_penduduk: z.coerce.number().int().nullable().optional(),
  stat_kepala_keluarga: z.coerce.number().int().nullable().optional(),
  stat_luas_wilayah: z.string().nullable().optional(),
  stat_jumlah_desa: z.coerce.number().int().nullable().optional(),
  stat_rw: z.coerce.number().int().nullable().optional(),
  stat_rt: z.coerce.number().int().nullable().optional(),
  stat_pria: z.coerce.number().int().nullable().optional(),
  stat_wanita: z.coerce.number().int().nullable().optional(),
  
  // Batas Wilayah
  batas_utara: z.string().nullable().optional(),
  batas_selatan: z.string().nullable().optional(),
  batas_timur: z.string().nullable().optional(),
  batas_barat: z.string().nullable().optional(),
});

const profilKecamatanUpdateSchema = profilKecamatanSchema.partial();

module.exports = { profilKecamatanSchema, profilKecamatanUpdateSchema };