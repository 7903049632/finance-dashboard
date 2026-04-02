import { useState, useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import RecordForm from "../components/RecordForm.jsx";
import RecordTable from "../components/RecordTable.jsx";
import api from "../api/axios.js";

export default function Records() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const res = await api.get("/records", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setRecords(res.data.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRecords();
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Records</h1>
        <RecordForm refresh={() => setRecords([...records])} />
        <RecordTable records={records} refresh={() => setRecords([...records])} />
      </div>
    </>
  );
}