const service = require("../services/dashboard.service");
const { successResponse } = require("../utils/response");

exports.getStats = async (req, res, next) => {
  try {
    const data = await service.getDashboardStats();
    successResponse(res, data, "Dashboard fetched");
  } catch (err) {
    next(err);
  }
};