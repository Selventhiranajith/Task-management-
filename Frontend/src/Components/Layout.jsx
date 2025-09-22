import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import { FaBars } from "react-icons/fa";
import "../styles/Layout.css";
import logo1 from "../assets/logo1.png"; // 👈 add your images
import logo2 from "../assets/logo2.png";

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setIsSidebarOpen(true);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="layout">
      {/* 🔹 Top Bar (always full width) */}
      <div className="topbar">
        {isMobile && (
          <button
            className="hamburger-btn"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <FaBars />
          </button>
        )}

        {/* 🔹 Centered Project Name + Images */}
        <div className="topbar-center">
          <h2 className="project-name">Task Management</h2>
          <img src={logo1} alt="Logo1" className="topbar-img" />
          <img src={logo2} alt="Logo2" className="topbar-img" />
        </div>
      </div>

      {/* 🔹 Main Section */}
      <div className="main">
        {isSidebarOpen && (
          <Sidebar
            isMobile={isMobile}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}
        <div className={`content ${isSidebarOpen ? "with-sidebar" : ""}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
