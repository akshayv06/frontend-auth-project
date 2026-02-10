import { LayoutDashboard, CheckSquare, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-64 border-r border-gray-200 min-h-screen flex flex-col justify-between bg-white">
      <div>
        <h2 className="text-lg font-semibold p-6">Task Management System</h2>

        <nav className="px-4 space-y-2">
          <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
          <NavItem icon={<CheckSquare size={18} />} label="Tasks" />
        </nav>
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-purple-500 text-white flex items-center justify-center font-semibold">
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>
          <div>
            <p className="text-sm font-medium">{user?.name || "User"}</p>
            <p className="text-xs text-gray-500">{user?.role || "user"}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm hover:bg-gray-50 transition"
        >
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition ${
        active ? "bg-purple-100 text-purple-600 font-medium" : "text-gray-600 hover:bg-gray-50"
      }`}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
}
