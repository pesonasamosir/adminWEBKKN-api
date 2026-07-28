const createCrudService = require("./crudFactory.service");
const { sanitizeSubdomain, provisionSubdomainForDesa } = require("./subdomainProvision.service");

// Menambahkan field baru sesuai struktur database dan TypeScript template
const fields = [
  "slug", "nama", "nama_singkat", "kecamatan", "kabupaten", "tagline",
  "warna_primer", "warna_aksen", "banner", "foto_kelompok", "foto", 
  "kepala_desa", "sekretaris", "foto_kepala_desa", "tahun_berdiri", 
  "deskripsi", "sejarah", "visi", "misi", "dusun", "pengurus", 
  "geografis", "kontak", "sosmed", "penduduk", "luas_wilayah", 
  "rt", "rw", "aktif"
];

const baseService = createCrudService("desa", fields, "id ASC", "Desa");

module.exports = {
  ...baseService,

  async create(data) {
    const payload = { ...data };
    if (payload.slug) {
      payload.slug = sanitizeSubdomain(payload.slug);
    }

    const created = await baseService.create(payload);
    const provision = await provisionSubdomainForDesa(created.slug);

    return {
      ...created,
      subdomain_info: provision,
    };
  },

  async update(id, data) {
    const payload = { ...data };
    if (payload.slug) {
      payload.slug = sanitizeSubdomain(payload.slug);
    }

    const updated = await baseService.update(id, payload);

    let provision = null;
    if (payload.slug || updated.aktif) {
      provision = await provisionSubdomainForDesa(updated.slug);
    }

    return {
      ...updated,
      subdomain_info: provision,
    };
  },
};