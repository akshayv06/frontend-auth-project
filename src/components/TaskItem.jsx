import { Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function TaskItem({ task, onStatusChange, onDelete }) {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-600";
      case "medium":
        return "bg-yellow-100 text-yellow-600";
      case "low":
        return "bg-green-100 text-green-600";
      default:
        return "bg-red-100 text-red-600";
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "border-gray-300 text-gray-700";
      case "in progress":
        return "border-blue-300 text-blue-700";
      case "completed":
        return "border-green-300 text-green-700";
      default:
        return "border-gray-300 text-gray-700";
    }
  };

  return (
    <div className="border border-gray-200 rounded-xl p-4 flex justify-between items-start hover:shadow-md transition">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h4 className="font-semibold text-gray-800">{task.title}</h4>
          <span className={`ml-2 text-xs px-2 py-1 rounded font-medium ${getPriorityColor(task.priority)}`}>
            {task.priority || "HIGH"}
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">{task.description}</p>
        <p className="text-xs text-gray-400 mt-2">
          Created {new Date(task.createdAt).toLocaleDateString()}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <select
          value={task.status || "Pending"}
          onChange={(e) => onStatusChange(task._id || task.id, e.target.value)}
          className={`border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 ${getStatusColor(task.status)}`}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        {isAdmin && (
          <button
            onClick={() => onDelete(task._id || task.id)}
            className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
