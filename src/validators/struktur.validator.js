const { z } = require("zod");

const strukturSchema = z.object({
  nama: z.string().min(3).max(150),
  jabatan: z.string().min(3).max(150),
  foto: z.string().url().optional().or(z.literal("")),
  periode: z.string().optional().or(z.literal("")),
});

const strukturUpdateSchema = strukturSchema.partial();

module.exports = { strukturSchema, strukturUpdateSchema };
