const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/ApiResponse");

/**
 * Factory generik untuk controller CRUD, dipasangkan dengan crudFactory.service.
 * @param {object} service - hasil createCrudService(...)
 * @param {string[]} filterKeys - query params yang boleh dipakai untuk filter (contoh: ["village_id","kategori"])
 */
function createCrudController(service, filterKeys = []) {
  return {
    getAll: asyncHandler(async (req, res) => {
      const filters = {};
      filterKeys.forEach((key) => {
        if (req.query[key] !== undefined) filters[key] = req.query[key];
      });

      const data = await service.getAll(filters);
      res.status(200).json(new ApiResponse(200, data, "Data berhasil diambil"));
    }),

    getById: asyncHandler(async (req, res) => {
      const data = await service.getById(req.params.id);
      res.status(200).json(new ApiResponse(200, data, "Data berhasil diambil"));
    }),

    getBySlug: asyncHandler(async (req, res) => {
      const data = await service.getBySlug(req.params.slug);
      res.status(200).json(new ApiResponse(200, data, "Data berhasil diambil"));
    }),

    create: asyncHandler(async (req, res) => {
      const data = await service.create(req.body);
      res.status(201).json(new ApiResponse(201, data, "Data berhasil dibuat"));
    }),

    update: asyncHandler(async (req, res) => {
      const data = await service.update(req.params.id, req.body);
      res.status(200).json(new ApiResponse(200, data, "Data berhasil diperbarui"));
    }),

    remove: asyncHandler(async (req, res) => {
      await service.remove(req.params.id);
      res.status(200).json(new ApiResponse(200, null, "Data berhasil dihapus"));
    }),
  };
}

module.exports = createCrudController;
