import { useState, useEffect } from "react";
import api from "../api/axios.js";

export default function RecordTable({ refreshTrigger }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/records", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecords(res.data.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [refreshTrigger]); // re-fetch when parent triggers

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this record?")) return;
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/records/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchRecords(); // Refresh
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4 border rounded">
      <h3 className="text-lg mb-2">Records</h3>
      {loading ? (
        <p>Loading...</p>
      ) : records.length === 0 ? (
        <p>No records found.</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-700">
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Category</th>
              <th className="p-2 border">Type</th>
              <th className="p-2 border">Amount</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r._id} className="even:bg-gray-800">
                <td className="p-2 border">{new Date(r.date).toLocaleDateString()}</td>
                <td className="p-2 border">{r.category}</td>
                <td className="p-2 border">{r.type}</td>
                <td className="p-2 border">₹{r.amount}</td>
                <td className="p-2 border">{r.description}</td>
                <td className="p-2 border">
                  <button
                    onClick={() => handleDelete(r._id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}