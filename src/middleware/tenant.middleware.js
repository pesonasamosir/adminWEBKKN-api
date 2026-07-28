const desaService = require("../services/desa.service");

const RESERVED_SUBDOMAINS = new Set(["admin", "www", "api"]);

const identifyTenant = async (req, res, next) => {
  try {
    // req.hostname sudah tanpa port pada Express
    const host = (req.hostname || req.headers.host || "").toLowerCase();
    const rootDomain = (process.env.ROOT_DOMAIN || "localhost").toLowerCase();

    if (!host || !rootDomain) {
      return next();
    }

    const suffix = `.${rootDomain}`;
    if (host.endsWith(suffix)) {
      const subdomain = host.slice(0, -suffix.length).trim();

      if (!subdomain || RESERVED_SUBDOMAINS.has(subdomain)) {
        return next();
      }

      const desa = await desaService.getBySlug(subdomain);
      if (!desa || desa.aktif === false) {
        return res.status(404).json({
          success: false,
          message: "Website Desa tidak ditemukan atau sedang tidak aktif.",
        });
      }

      req.tenant = desa;
      req.isSubdomain = true;
    }

    next();
  } catch (error) {
    // Jika slug subdomain tidak ditemukan, biarkan request lanjut untuk domain non-tenant.
    if (error && error.statusCode === 404) {
      return next();
    }

    // eslint-disable-next-line no-console
    console.error("Error identifying tenant:", error);
    return next(error);
  }
};

module.exports = identifyTenant;