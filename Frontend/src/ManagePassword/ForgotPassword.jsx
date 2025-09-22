import { useState } from "react";
import axios from "axios";
import "../ManagePassword/ForgotPassword.css";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function ForgotPassword() {
  const [username, setUsername] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1); // 1=email, 2=otp+password
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Step 1: request OTP
  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    const value = username.trim();
    if (!value) {
      setError("Please enter your email or username.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${BASE}/forgot-password`, {
        UserName: value,
      });
      setMessage(res?.data?.message || "If an account exists, an OTP has been sent.");
      setStep(2); 
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Try again later.");
    } finally {
      setLoading(false);
    }
  }

  // Step 2: verify OTP + reset password
  async function handleReset(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!otp.trim() || !newPassword.trim()) {
      setError("OTP and New Password are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${BASE}/reset-password`, {
        otp,
        newPassword,
      });
      setMessage(res?.data?.message || "Password reset successful.");
      setStep(1); 
      setOtp("");
      setNewPassword("");
      setUsername("");
    } catch (err) {
      setError(err.response?.data?.error || "Invalid OTP or expired.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fp-container">
      <div className="fp-card">
        <h2 className="fp-title">Forgot Password</h2>
        <p className="fp-subtitle">
          {step === 1 ? "Enter your email" : "Enter OTP and new password"}
        </p>

        {error && <div className="fp-alert error">{error}</div>}
        {message && <div className="fp-alert success">{message}</div>}

        {step === 1 ? (
          <form onSubmit={handleSubmit} className="fp-form">
            <label>Email</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter email"
              autoComplete="username"
              required
            />
            <button className="fp-button" type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleReset} className="fp-form">
            <label>OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              required
            />

            <label>New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              autoComplete="new-password"
              required
            />

            <button className="fp-button" type="submit" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        <div className="fp-links">
          <a href="/login" className="link">← Back to Login</a>
        </div>
      </div>
    </div>
  );
}
