import React, { useState } from "react";
import api from "../api/axios.js";

export default function RecordForm({ refresh }) {
  const [form, setForm] = useState({ amount: "", type: "income", category: "", description: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/records", { ...form });
      setForm({ amount: "", type: "income", category: "", description: "" });
      refresh(); // refresh records table
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-2">
      <input type="number" name="amount" placeholder="Amount" value={form.amount} onChange={handleChange} required className="p-2 rounded text-black"/>
      <select name="type" value={form.type} onChange={handleChange} className="p-2 rounded text-black">
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <input type="text" name="category" placeholder="Category" value={form.category} onChange={handleChange} className="p-2 rounded text-black"/>
      <input type="text" name="description" placeholder="Description" value={form.description} onChange={handleChange} className="p-2 rounded text-black"/>
      <button type="submit" className="bg-green-600 p-2 rounded">Add Record</button>
    </form>
  );
}