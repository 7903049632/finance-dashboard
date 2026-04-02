const authService = require("../services/auth.service");
const { successResponse } = require("../utils/response");

exports.register = async (req, res, next) => {
  try {
    const user = await authService.registerUser(req.body);
    successResponse(res, user, "User registered successfully");
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const data = await authService.loginUser(
      req.body.email,
      req.body.password
    );
    successResponse(res, data, "Login successful");
  } catch (err) {
    next(err);
  }
};