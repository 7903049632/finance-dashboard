import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios.js";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await api.get("/dashboard");
      setData(res.data.data);
    })();
  }, []);

  if (!data) return <p className="loading">Loading...</p>;

  const chartData = data.monthly.map((m) => ({
    month: m._id,
    amount: m.total,
  }));

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        <div className="grid-3 mb-8">
          <div className="stats-card stats-income">
            Income: ₹{data.totalIncome}
          </div>
          <div className="stats-card stats-expense">
            Expense: ₹{data.totalExpense}
          </div>
          <div className="stats-card stats-balance">
            Balance: ₹{data.balance}
          </div>
        </div>

        <div className="card">
          <h2 className="mb-4 font-semibold">Monthly Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}