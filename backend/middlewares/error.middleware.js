const { errorResponse } = require("../utils/response");

module.exports = (err, req, res, next) => {
  errorResponse(res, err.message || "Server Error", 500);
};