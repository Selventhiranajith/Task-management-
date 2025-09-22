import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Login.css"; // 🔄 reuse login styles
import { FaSignInAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";

// ✅ import context
import { useUser } from "../context/UserContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { setUser } = useUser();

  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Handle login
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/login", {
        UserName: email,
        Password: pwd,
      });

      // ✅ Extract user data from API
      const userId = res?.data?.UserId;
      const username = res?.data?.UserName;
      const fullName = res?.data?.FullName; // ✅ full name from API
      const role = res?.data?.RoleName; // "Admin" or "Member"

      // ✅ Prepare object
      const userData = { 
        UserId: userId, 
        UserName: username, 
        FullName: fullName,   // ✅ include full name
        Role: role 
      };

      // ✅ Save to context + localStorage
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));

      // ✅ Navigate based on role
      if (role === "Admin") {
        navigate("/dashboard"); // Admin Dashboard
      } else if (role === "Member") {
        navigate("/member-dashboard"); // Member Dashboard
      } else {
        alert("Unknown role, please contact support.");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Title with logos */}
        <h2 className="login-title">
          <img src={logo1} alt="logo1" className="title-img" />
          Task Manager
          <img src={logo2} alt="logo2" className="title-img" />
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="login-form">
          <label>Email / Username</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Your Email"
            required
          />

          <label>Password</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              placeholder="Enter Your Password"
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button type="submit" className="login-button" disabled={loading}>
            <FaSignInAlt className="login-icon" />
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Links */}
        <div className="login-links">
          <p>
            Don’t have an account?{" "}
            <Link to="/signup" className="link">
              Sign Up
            </Link>
          </p>
          <p>
            Forgot your password?{" "}
            <Link to="/forgot-password" className="link">
              Reset
            </Link>
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="login-right">
        <h1>WELCOME BACK!</h1>
        <p>Our task management app helps you stay organized.</p>
      </div>
    </div>
  );
}
