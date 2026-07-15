const { z } = require("zod");

const loginSchema = z.object({
  identifier: z.string().min(3, "Username/email wajib diisi"), // username atau email
  password: z.string().min(6, "Password minimal 6 karakter"),
});

const registerSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email(),
  nama: z.string().min(3).max(150),
  password: z.string().min(6, "Password minimal 6 karakter"),
  role: z.enum(["admin", "editor"]).default("editor"),
});

const changePasswordSchema = z.object({
  password_lama: z.string().min(6),
  password_baru: z.string().min(6),
});

const updateProfileSchema = z.object({
  nama: z.string().min(3).max(150).optional(),
  email: z.string().email().optional(),
  username: z.string().min(3).max(50).optional(),
});

module.exports = { loginSchema, registerSchema, changePasswordSchema, updateProfileSchema };
