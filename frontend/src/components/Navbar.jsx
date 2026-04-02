import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <div className="navbar flex justify-between p-4 bg-gray-800 text-white">
      <div className="flex gap-6">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/records">Records</Link>
      </div>
      <button onClick={logout} className="btn-red px-3 py-1 bg-red-600 rounded">
        Logout
      </button>
    </div>
  );
}