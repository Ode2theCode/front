import React from "react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between", // Space between app name and options
        alignItems: "center", // Vertically centers the content
        padding: "0.5rem 1.5rem", // Reduced padding for thinner height
        backgroundColor: "#ebaf8d", // Purple background
        position: "fixed", // Makes the header stay on top
        width: "100%",
        top: 0,
        zIndex: 1000, // Ensures it's above other elements
      }}
    >
      {/* App Name with Icon */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
        <span style={{ fontSize: "1.5rem", color: "black" }}>💬</span>
        <h1 style={{ fontSize: "1.4rem", color: "black", margin: 0 }}>
          App Name
        </h1>
      </div>

      {/* Navigation Links */}
      <nav style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
        <Link
          to="/dashboard"
          style={{
            textDecoration: "none",
            color: "black",
            fontSize: "1.2rem", // Reduced font size
            fontWeight: "bold",
          }}
        >
          Home
        </Link>
        <Link
          to="/AboutUs"
          style={{
            textDecoration: "none",
            color: "black",
            fontSize: "1.2rem", // Reduced font size
            fontWeight: "bold",
          }}
        >
          About Us
        </Link>
        <Link
          to="/team"
          style={{
            textDecoration: "none",
            color: "black",
            fontSize: "1.2rem", // Reduced font size
            fontWeight: "bold",
          }}
        >
          Teams
        </Link>
        {/* Login and Sign Up Buttons */}
        <div style={{ display: "flex", gap: "0.8rem" }}>
          <Link
            to="/login"
            style={{
              textDecoration: "none",
              backgroundColor: "black",
              color: "#ebaf8d", // Matches the purple background
              fontSize: "1.2rem", // Reduced font size
              fontWeight: "bold",
              padding: "0.4rem 1rem", // Reduced padding
              borderRadius: "15px", // Slightly smaller border radius
            }}
          >
            Login
          </Link>
          <Link
            to="/signup"
            style={{
              textDecoration: "none",
              color: "black",
              fontSize: "1.2rem", // Reduced font size
              fontWeight: "bold",
              padding: "0.4rem 1rem", // Reduced padding
              borderRadius: "15px", // Slightly smaller border radius
              border: "2px solid black",
            }}
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Header;
