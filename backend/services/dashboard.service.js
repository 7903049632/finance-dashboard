const Record = require("../models/record.model");

exports.getDashboardStats = async () => {
  const data = await Record.aggregate([
    { $match: { isDeleted: false } },

    {
      $group: {
        _id: null,
        totalIncome: {
          $sum: {
            $cond: [{ $eq: ["$type", "income"] }, "$amount", 0]
          }
        },
        totalExpense: {
          $sum: {
            $cond: [{ $eq: ["$type", "expense"] }, "$amount", 0]
          }
        }
      }
    }
  ]);

  const totalIncome = data[0]?.totalIncome || 0;
  const totalExpense = data[0]?.totalExpense || 0;
  const balance = totalIncome - totalExpense;

  // 📊 category breakdown
  const category = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: { category: "$category", type: "$type" },
        total: { $sum: "$amount" }
      }
    }
  ]);

  // 📅 monthly trends
  const monthly = await Record.aggregate([
    { $match: { isDeleted: false } },
    {
      $group: {
        _id: { $month: "$date" },
        total: { $sum: "$amount" }
      }
    }
  ]);

  // 🕒 recent
  const recent = await Record.find({ isDeleted: false })
    .sort("-date")
    .limit(5);

  return {
    totalIncome,
    totalExpense,
    balance,
    category,
    monthly,
    recent
  };
};