import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

const Navbar = () => {
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  // 🔐 Check session
  useEffect(() => {
    API.get("check-auth/")
      .then((res) => {
        if (res.data.authenticated) {
          setRole(res.data.role);
        } else {
          setRole(null);
        }
      })
      .catch(() => setRole(null));
  }, []);

  // 🚪 Logout
  const handleLogout = () => {
    API.post("logout/")
      .then(() => {
        setRole(null);
        window.location.href = "/login"; // 🔥 full refresh
      });
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "12px 20px",
      background: "#222",
      color: "white"
    }}>

      <h3>Kirana Store 🛒</h3>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>

        {/* 🔓 NOT LOGGED IN */}
        {!role && (
          <>
            <Link to="/login" style={{ color: "white" }}>Login</Link>
            <Link to="/register" style={{ color: "white" }}>Register</Link>
          </>
        )}

        {/* 👤 CUSTOMER NAV */}
        {role === "customer" && (
          <>
            <Link to="/products" style={{ color: "white" }}>Products</Link>
            <Link to="/cart" style={{ color: "white" }}>Cart</Link>
            <Link to="/orders" style={{ color: "white" }}>Orders</Link>
          </>
        )}

        {/* 👨‍💼 OWNER NAV */}
        {role === "owner" && (
          <>
            <Link to="/dashboard" style={{ color: "white" }}>Dashboard</Link>
            <Link to="/owner-products" style={{ color: "white" }}>Edit Products</Link>
            <Link to="/orders" style={{ color: "white" }}>Orders</Link>
          </>
        )}

        {/* 🚪 LOGOUT */}
        {role && (
          <button onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;