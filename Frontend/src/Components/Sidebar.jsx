// src/components/Sidebar.jsx
import React, { useEffect, useState } from "react";
import { Nav } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import {
FaHome, 
  FaUsers, 
  FaTasks, 
  FaClipboardList, 
  FaSignOutAlt  
} from "react-icons/fa";

// ✅ Import context
import { useUser } from "../context/UserContext";

const Sidebar = ({ onClose, isMobile }) => {
  const { user, setUser } = useUser(); // <-- subscribe directly to context
  const navigate = useNavigate();
  const location = useLocation();


  // ✅ Admin menu
const adminMenu = [
  { id: "dashboard", label: "Dashboard", icon: <FaHome />, path: "/dashboard" },             // Home/Dashboard
  { id: "team-tasks", label: "Team Tasks", icon: <FaUsers />, path: "/team-tasks" },         // Team-related
  { id: "tasks", label: "Tasks", icon: <FaTasks />, path: "/tasks" },                        // Task management
];


  // ✅ Member menu
const memberMenu = [
  { id: "member-dashboard", label: "Dashboard", icon: <FaHome />, path: "/member-dashboard" }, // Dashboard
  { id: "my-tasks", label: "My Tasks", icon: <FaClipboardList />, path: "/my-tasks" },         // Personal tasks
];


  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null); // clear context
    navigate("/"); // go back to login page
  };

  // ✅ Common menu (logout uses handler instead of static path)
  const commonMenu = [
    { id: "logout", label: "Logout", icon: <FaSignOutAlt />, action: handleLogout },
  ];

  // ✅ Normalize role ("Admin"/"Member" → "admin"/"member")
  const role = user?.Role?.toLowerCase();
  const menuItems =
    role === "admin" ? [...adminMenu, ...commonMenu] : [...memberMenu, ...commonMenu];

  // ✅ User initial
  const initial = user?.FullName
    ? user.FullName.charAt(0).toUpperCase()
    : (user?.UserName?.charAt(0).toUpperCase() || "U");

  return (
    <div
      className="sidebar d-flex flex-column"
      style={{ width: "250px", height: "100vh", position: "fixed" }}
    >
      {/* User Info */}
      <div className="p-4 border-bottom text-center">
        <div
          className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2"
          style={{
            width: "60px",
            height: "60px",
            fontSize: "1.8rem",
            fontWeight: "bold",
            background: "var(--blue)",
            color: "#fff",
          }}
        >
          {initial}
        </div>
        <h6 className="mb-0" style={{ color: "var(--ink)" }}>
          {user?.FullName || "Unknown User"}
        </h6>
        <small className="text-muted">{user?.UserName || "username@exam.com"}</small>

      </div>

      {/* Menu Items */}
      <Nav className="flex-column mt-3 sidebar-nav">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <div
              key={item.id}
              className={`nav-item ${isActive ? "active" : ""}`}
              onClick={() => {
                if (item.action) {
                  item.action();
                } else {
                  navigate(item.path);
                }
                if (isMobile && typeof onClose === "function") {
                  onClose();
                }
              }}
              role="button"
            >
              <span className="me-2">{item.icon}</span>
              {item.label}
            </div>
          );
        })}
      </Nav>

   
    </div>
  );
};

export default Sidebar;
