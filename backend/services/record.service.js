const Record = require("../models/record.model");

exports.createRecord = async (data, userId) => {
  return await Record.create({ ...data, createdBy: userId });
};

exports.getRecords = async (query) => {
  const filter = { isDeleted: false };

  // 🔍 filtering
  if (query.type) filter.type = query.type;
  if (query.category) filter.category = query.category;

  if (query.startDate && query.endDate) {
    filter.date = {
      $gte: new Date(query.startDate),
      $lte: new Date(query.endDate)
    };
  }

  // 📄 pagination
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 5;
  const skip = (page - 1) * limit;

  // 🔽 sorting
  const sort = query.sort || "-date";

  const records = await Record.find(filter)
    .sort(sort)
    .skip(skip)
    .limit(limit);

  const total = await Record.countDocuments(filter);

  return {
    total,
    page,
    limit,
    data: records
  };
};

exports.updateRecord = async (id, data) => {
  return await Record.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteRecord = async (id) => {
  return await Record.findByIdAndUpdate(id, { isDeleted: true });
};