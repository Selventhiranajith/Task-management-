import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Login.css"; // reuse login styles
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    adminCode: "",
  });
  const [loading, setLoading] = useState(false);

  const setField = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!form.name || !form.email || !form.password) {
      alert("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    try {
      const payload = {
        FullName: form.name,
        UserName: form.email,
        Password: form.password,
        AdminId: form.adminCode ? parseInt(form.adminCode) : 0,
      };

      const res = await axios.post("http://localhost:5000/create-user", payload);

      if (res.status === 200 || res.status === 201) {
        alert(`Account created successfully for ${form.name}!`);
        setForm({ name: "", email: "", password: "", adminCode: "" });
        navigate("/login");
      } else {
        alert("Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      alert(
        err.response?.data?.message ||
          "Registration failed. Please check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">
          <img src={logo1} alt="logo1" className="title-img" />
          Task Manager
          <img src={logo2} alt="logo2" className="title-img" />
        </h2>

        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={setField("name")}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={setField("email")}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={setField("password")}
            required
          />

          <input
            type="text"
            placeholder="Admin Code (optional)"
            value={form.adminCode}
            onChange={setField("adminCode")}
          />

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <div className="login-links">
          <p>
            Already have an account?{" "}
            <span className="link" onClick={() => navigate("/login")}>
              Login
            </span>
          </p>
        </div>
      </div>

      <div className="login-right">
        <h1>JOIN US!</h1>
        <p>Create your account and start managing your tasks effectively.</p>
      </div>
    </div>
  );
}
