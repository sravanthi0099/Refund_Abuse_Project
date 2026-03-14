import React, { useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "./AuthContext";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Toast from "../components/ui/Toast";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = useMemo(() => location.state?.from || "/dashboard", [location.state]);

  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, type: "success", message: "" });

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false, type: "success", message: "" }), 2200);
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      showToast("error", "Username and password are required");
      return;
    }

    setLoading(true);
    const result = await login(username, password);
    setLoading(false);

    if (!result.ok) {
      showToast("error", result.message || "Login failed");
      return;
    }

    showToast("success", "Welcome back");
    setTimeout(() => navigate(redirectTo, { replace: true }), 300);
  };

  return (
    <div className="authRoot">
      {toast.show ? <Toast type={toast.type} message={toast.message} /> : null}

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="authWrap"
      >
        <Card className="authCard">
          <div className="authBrand">
            <div className="brandBadge">RG</div>
            <div>
              <div className="authBrandTitle">RefundGuard</div>
              <div className="authBrandSub">Fraud Operations Console</div>
            </div>
          </div>

          <h1 className="authTitle">Admin Login</h1>
          <p className="authSub">Secure access to refund abuse monitoring</p>

          <form onSubmit={onSubmit} className="authForm">
            <div className="field">
              <label>Username</label>
              <input
                className="input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                placeholder="Enter username"
              />
            </div>

            <div className="field">
              <label>Password</label>
              <input
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Enter password"
              />
            </div>

            <Button type="submit" className="fullBtn" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}