import React, { useState, useEffect } from "react";
import { login, register } from "../api/authApi";
import FeatureCard from "../components/FeatureCard";
import { ShieldCheck, Database, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    console.log("AuthPage useEffect triggered. User:", user);
    if (user) {
      console.log("Navigating to dashboard...");
      navigate("/dashboard");
    }
  }, [user]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        const res = await login({ email: form.email, password: form.password });
        localStorage.setItem("token", res.data.token);
      } else {
        await register(form);
        setIsLogin(true);
        setForm({ name: "", email: "", password: "" });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* LEFT */}
      <div className="flex flex-col justify-center px-10">
        <h1 className="text-3xl font-bold text-primary mb-1">PrimeTrade.</h1>
        <p className="text-gray-500 mb-6">Backend Assignment & Task Manager</p>

        <div className="flex mb-6">
          <button
            className={`flex-1 py-2 rounded-l-lg font-medium transition ${
              isLogin ? "bg-primary text-white" : "bg-gray-100 text-gray-700"
            }`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`flex-1 py-2 rounded-r-lg font-medium transition ${
              !isLogin ? "bg-primary text-white" : "bg-gray-100 text-gray-700"
            }`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        <h2 className="text-2xl font-semibold mb-1">
          {isLogin ? "Welcome back" : "Create account"}
        </h2>
        <p className="text-gray-500 mb-4">
          {isLogin
            ? "Enter your credentials to access your account"
            : "Register to manage your tasks"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          {!isLogin && (
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="input"
              required={!isLogin}
            />
          )}

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="input"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="input"
            required
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-purple-600 transition disabled:opacity-50"
          >
            {loading ? "Loading..." : isLogin ? "Sign In →" : "Register →"}
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-4">
          💡 <b>Tip:</b> Use admin email to test RBAC features
        </p>
      </div>

      {/* RIGHT */}
      <div className="hidden md:flex flex-col justify-center px-12 bg-gradient-to-br from-purple-400 via-purple-500 to-purple-700">
        <FeatureCard
          icon={<ShieldCheck />}
          title="Secure Authentication"
          desc="JWT implementation with password hashing and secure session management."
        />
        <FeatureCard
          icon={<Database />}
          title="Scalable Database"
          desc="Robust schema design supporting high volume task operations."
        />
        <FeatureCard
          icon={<Zap />}
          title="High Performance"
          desc="Optimized API endpoints with fast response times."
        />
      </div>
    </div>
  );
}
