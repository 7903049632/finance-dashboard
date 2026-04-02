const service = require("../services/record.service");
const { successResponse } = require("../utils/response");

exports.create = async (req, res, next) => {
  try {
    const record = await service.createRecord(req.body, req.user.id);
    successResponse(res, record, "Record created");
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const records = await service.getRecords(req.query);
    successResponse(res, records, "Records fetched");
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const record = await service.updateRecord(req.params.id, req.body);
    successResponse(res, record, "Record updated");
  } catch (err) {
    next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    await service.deleteRecord(req.params.id);
    successResponse(res, null, "Record deleted");
  } catch (err) {
    next(err);
  }
};