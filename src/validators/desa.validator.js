const { z } = require("zod");

// Skema untuk elemen di dalam JSONB "dusun"
const dusunSchema = z.object({
  nama: z.string().min(1, "Nama dusun wajib diisi"),
  ketua: z.string().min(1, "Nama ketua wajib diisi"),
  jumlah_kk: z.coerce.number().int().nonnegative(),
  jumlah_jiwa: z.coerce.number().int().nonnegative(),
});

// Skema untuk elemen di dalam JSONB "pengurus"
const pengurusSchema = z.object({
  id: z.coerce.number().int().optional(),
  nama: z.string().min(1, "Nama pengurus wajib diisi"),
  jabatan: z.string().min(1, "Jabatan wajib diisi"),
  kategori: z.enum(["kepala", "sekretariat", "kasi", "bpd", "kadus"], {
    errorMap: () => ({ message: "Kategori pengurus tidak valid" })
  })
});

const desaSchema = z.object({
  slug: z.string().min(2, "Slug minimal 2 karakter").max(100),
  nama: z.string().min(3, "Nama desa minimal 3 karakter").max(150),
  nama_singkat: z.string().optional(),
  kecamatan: z.string().optional(),
  kabupaten: z.string().optional(),
  tagline: z.string().optional(),
  
  // Tampilan / Visual
  warna_primer: z.string().optional(),
  warna_aksen: z.string().optional(),
  banner: z.string().url("URL banner tidak valid").optional().or(z.literal("")),
  foto_kelompok: z.string().url("URL foto kelompok tidak valid").optional().or(z.literal("")),
  foto: z.string().url("URL foto tidak valid").optional().or(z.literal("")), // Kolom lama tetap dipertahankan
  
  // Profil Pemerintahan
  kepala_desa: z.string().optional(),
  sekretaris: z.string().optional(),
  foto_kepala_desa: z.string().url("URL foto kepala desa tidak valid").optional().or(z.literal("")),
  tahun_berdiri: z.string().optional(),
  deskripsi: z.string().optional(),
  sejarah: z.string().optional(),
  visi: z.string().optional(),
  
  // JSONB Arrays
  misi: z.array(z.string()).optional(),
  dusun: z.array(dusunSchema).optional(),
  pengurus: z.array(pengurusSchema).optional(),
  
  // JSONB Objects
  geografis: z.object({
    letak_geografis: z.string().optional(),
    ketinggian: z.string().optional(),
    batas: z.object({
      utara: z.string().optional(),
      selatan: z.string().optional(),
      timur: z.string().optional(),
      barat: z.string().optional(),
    }).optional(),
    deskripsi: z.string().optional(),
  }).optional(),
  
  kontak: z.object({
    telepon: z.string().optional(),
    email: z.string().optional().or(z.literal("")), 
    alamat: z.string().optional(),
  }).optional(),
  
  sosmed: z.object({
    facebook: z.string().url("URL Facebook tidak valid").optional().or(z.literal("")),
    instagram: z.string().url("URL Instagram tidak valid").optional().or(z.literal("")),
  }).optional(),

  // Statistik & Wilayah (termasuk field lama)
  penduduk: z.coerce.number().int().nonnegative().optional(),
  luas_wilayah: z.string().optional(),
  rt: z.coerce.number().int().nonnegative().optional(),
  rw: z.coerce.number().int().nonnegative().optional(),
  
  // Status
  aktif: z.coerce.boolean().optional(),
});

const desaUpdateSchema = desaSchema.partial();

module.exports = { desaSchema, desaUpdateSchema };