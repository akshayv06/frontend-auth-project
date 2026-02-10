import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import TaskItem from "../components/TaskItem";
import TaskForm from "../components/TaskForm";
import { getTasks, updateTask, deleteTask, createTask } from "../api/taskApi";
import { useAuth } from "../context/AuthContext";
import { Database, Clock, RefreshCcw, CheckCircle } from "lucide-react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const { token } = useAuth();
  const navigate = useNavigate();

  const loadTasks = async () => {
    try {
      setLoading(true);
      const res = await getTasks();
      setTasks(Array.isArray(res) ? res : res.data || []);
      setError("");
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login");
      } else {
        setError(err.response?.data?.message || "Failed to load tasks");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    loadTasks(); // Only call if token exists
  }, [token, navigate]);

  const stats = {
    total: tasks.length,
    pending: tasks.filter((t) => (t.status || "Pending").toLowerCase() === "pending").length,
    progress: tasks.filter((t) => (t.status || "").toLowerCase() === "in progress").length,
    done: tasks.filter((t) => (t.status || "").toLowerCase() === "completed").length,
  };

  const changeStatus = async (id, status) => {
    try {
      await updateTask(id, { status });
      setTasks((prev) =>
        prev.map((t) => (t._id === id || t.id === id ? { ...t, status } : t))
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id && t.id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete task");
    }
  };

  const handleCreateTask = async (data) => {
    try {
      await createTask(data);
      setShowForm(false);
      loadTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create task");
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-500 mt-1">Manage your tasks and track progress.</p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-600 transition"
          >
            + Create Task
          </button>
        </div>

        {/* Create Task Form (Modal) */}
        {showForm && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 w-96 shadow-xl">
              <h2 className="text-2xl font-bold mb-4">Create Task</h2>
              <TaskForm
                onCreated={() => {
                  setShowForm(false);
                  loadTasks();
                }}
              />
              <button
                onClick={() => setShowForm(false)}
                className="mt-4 w-full text-gray-600 hover:bg-gray-100 py-2 rounded-lg transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard title="Total Tasks" value={stats.total} icon={<Database />} />
          <StatCard title="Pending" value={stats.pending} icon={<Clock />} />
          <StatCard title="In Progress" value={stats.progress} icon={<RefreshCcw />} />
          <StatCard title="Completed" value={stats.done} icon={<CheckCircle />} />
        </div>

        {/* Recent Tasks */}
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-1">Recent Tasks</h3>
          <p className="text-gray-500 mb-4">A list of your tasks and their current status.</p>

          {loading && <p className="text-gray-500">Loading tasks...</p>}
          {error && <p className="text-red-500 mb-4">{error}</p>}
          {!loading && tasks.length === 0 && (
            <p className="text-gray-500 text-center py-8">No tasks yet. Create one to get started!</p>
          )}

          <div className="space-y-4">
            {tasks.map((task) => (
              <TaskItem
                key={task._id || task.id}
                task={task}
                onStatusChange={changeStatus}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
