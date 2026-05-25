import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; 
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/Login.css";

function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/admin/dashboard" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      await login(form);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
    
  };
  

  return (
    <main className="admin-login">
      <motion.form
        className="login-card glass"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <a className="back-home" href="/">
          ← Back to portfolio
        </a>
        <h1>Admin Login</h1>
        <p>Protected dashboard for portfolio content management.</p>
        <label>
          Email
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </label>
        {error && <div className="toast error">{error}</div>}
        <button className="btn primary" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </motion.form>
    </main>
  );
}

export default Login;
