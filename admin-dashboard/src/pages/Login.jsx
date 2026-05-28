// admin-dashboard/src/pages/Login.jsx (with full debugging)
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../api/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [debugInfo, setDebugInfo] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setDebugInfo(null);

    console.log("=== LOGIN ATTEMPT STARTED ===");
    console.log("Email:", email);
    console.log("Password length:", password.length);

    try {
      console.log("Sending request to:", `${API.defaults.baseURL}/auth/login`);
      
      const res = await API.post("/auth/login", { email, password });
      
      console.log("=== RESPONSE RECEIVED ===");
      console.log("Full response:", res);
      console.log("Response data:", res.data);
      console.log("isAdmin value:", res.data.isAdmin);
      console.log("Token received:", res.data.token ? "Yes" : "No");
      
      setDebugInfo({
        status: "success",
        data: res.data,
        isAdmin: res.data.isAdmin
      });

      // Check if user is admin
      if (res.data.isAdmin === true) {
        console.log("Admin access granted!");
        localStorage.setItem("adminToken", res.data.token);
        localStorage.setItem("adminInfo", JSON.stringify(res.data));
        toast.success("Welcome Admin!");
        navigate("/dashboard");
      } else {
        console.error("Admin access denied - isAdmin is:", res.data.isAdmin);
        toast.error("Access denied. Admin privileges required.");
        
        // Show detailed error
        setDebugInfo({
          status: "not_admin",
          message: `User is not admin. isAdmin value: ${res.data.isAdmin}`,
          userData: res.data
        });
      }
    } catch (error) {
      console.error("=== ERROR OCCURRED ===");
      console.error("Error object:", error);
      console.error("Error response:", error.response);
      console.error("Error message:", error.message);
      
      if (error.response) {
        console.error("Response status:", error.response.status);
        console.error("Response data:", error.response.data);
        setDebugInfo({
          status: "error",
          statusCode: error.response.status,
          message: error.response.data?.message || error.message
        });
      } else if (error.request) {
        console.error("No response received");
        setDebugInfo({
          status: "no_response",
          message: "Server not responding. Check if backend is running."
        });
      } else {
        console.error("Request error:", error.message);
        setDebugInfo({
          status: "request_error",
          message: error.message
        });
      }
      
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
      console.log("=== LOGIN ATTEMPT ENDED ===");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-800 rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cyan-400">Knowtica</h1>
          <p className="text-slate-400 mt-2">Admin Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-slate-300 mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400 transition"
              placeholder="admin@knowtica.com"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-400 transition"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login to Admin Panel"}
          </button>
        </form>

        {/* Debug Information Panel */}
        {debugInfo && (
          <div className="mt-6 p-4 bg-slate-900 rounded-lg border border-slate-700">
            <h3 className="text-sm font-semibold text-cyan-400 mb-2">Debug Info:</h3>
            <pre className="text-xs text-slate-300 overflow-auto">
              {JSON.stringify(debugInfo, null, 2)}
            </pre>
          </div>
        )}

        <div className="mt-6 text-center text-sm text-slate-500">
          <p>Demo Admin: admin@knowtica.com / admin123</p>
          <p className="text-xs mt-2">Check browser console (F12) for detailed logs</p>
        </div>
      </div>
    </div>
  );
}