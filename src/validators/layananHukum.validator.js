const { z } = require("zod");

const layananHukumSchema = z.object({
  nama_firma: z.string().min(3).max(255),

  foto: z.string().url().optional().or(z.literal("")),

  deskripsi: z.string().min(10),

  alamat: z.string().min(5),

  link_gmaps: z.string().url().optional().or(z.literal("")),

  no_hp: z.string().min(8).max(20),

  email: z.string().email(),

  jam_operasional: z.array(z.string()).min(1),

  bidang_layanan: z.array(
    z.enum([
      "Hukum Perdata",
      "Hukum Pidana",
      "Pertanahan",
      "Waris",
      "Perceraian",
      "UMKM",
      "Mediasi",
    ])
  ).min(1),

  nama_advokat: z.string().optional().or(z.literal("")),

  persyaratan_konsultasi: z.array(z.string()).min(1),

  aktif: z.coerce.boolean().optional().default(true),
});

const layananHukumUpdateSchema = layananHukumSchema.partial();

module.exports = {
  layananHukumSchema,
  layananHukumUpdateSchema,
};