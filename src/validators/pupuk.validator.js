const { z } = require("zod");

// 1. Skema dasar yang dimiliki oleh kedua jenis pupuk
const baseSchema = z.object({
  id: z.string().min(1, "ID wajib diisi"),
  nama: z.string().min(3).max(200),
  gambar: z.string().url().optional().or(z.literal("")),
  deskripsi_singkat: z.string().optional(),
  warna: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Format warna harus Hex (contoh: #5C8B45)").optional(),
});

// 2. Skema khusus Pupuk Organik
const organikSchema = baseSchema.extend({
  kategori: z.literal("organik"),
  bahan: z.array(z.string()).optional(),
  langkah: z.array(z.string()).optional(),
  tips: z.string().optional(),
  // Pastikan field kimia tidak boleh dikirim
  sifat_fisik: z.undefined(),
  sifat_kimia: z.undefined(),
  sifat_fisiologis: z.undefined(),
});

// 3. Skema khusus Pupuk Kimia
const kimiaSchema = baseSchema.extend({
  kategori: z.literal("kimia"),
  sifat_fisik: z.object({
    bentuk: z.string(),
    warna: z.string(),
    senyawa: z.string(),
    kelarutan: z.string(),
    higroskopis: z.string(),
  }).optional(),
  sifat_kimia: z.object({
    rumusKimia: z.string(),
    kadarHara: z.string(),
  }).optional(),
  sifat_fisiologis: z.string().optional(),
  // Pastikan field organik tidak boleh dikirim
  bahan: z.undefined(),
  langkah: z.undefined(),
  tips: z.undefined(),
});

// 4. Skema utama untuk Create (menggunakan discriminated union pada 'kategori')
const pupukSchema = z.discriminatedUnion("kategori", [organikSchema, kimiaSchema]);

// 5. Skema untuk Update (parsial / opsional semua)
// Karena z.discriminatedUnion().partial() agak rumit di Zod,
// kita pecah menjadi z.union dari partial masing-masing skema
const pupukUpdateSchema = z.union([
  organikSchema.partial(),
  kimiaSchema.partial(),
]);

module.exports = { pupukSchema, pupukUpdateSchema };