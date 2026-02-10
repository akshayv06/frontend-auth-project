import { React, useState } from "react";
import { createTask } from "../api/taskApi";

export default function TaskForm({ onCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title required");
    
    setLoading(true);
    try {
      await createTask({ title, description });
      setTitle(""); // Clear form fields
      setDescription("");
      onCreated && onCreated(); // Notify parent to update tasks
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task Title"
        className="input"
        required
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description (optional)"
        rows={4}
        className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400 resize-none"
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-white py-2 rounded-lg font-medium hover:bg-purple-600 transition disabled:opacity-50"
      >
        {loading ? "Creating..." : "Create Task"}
      </button>
    </form>
  );
}
