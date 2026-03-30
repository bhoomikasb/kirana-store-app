import React, { useEffect, useState } from "react";
import API from "../services/api";
import "../styles.css";
import { Link } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [authorized, setAuthorized] = useState(null); // 🔥 null initially

  // 🔐 Check Auth
  useEffect(() => {
    API.get("check-auth/")
      .then((res) => {
        if (res.data.role === "owner") {
          setAuthorized(true);
        } else {
          setAuthorized(false);
        }
      })
      .catch(() => setAuthorized(false));
  }, []);

  // 📊 Fetch Dashboard ONLY if authorized
  useEffect(() => {
    if (authorized) {
      API.get("dashboard/")
        .then((res) => setData(res.data))
        .catch((err) => console.log(err));
    }
  }, [authorized]);

  // ⏳ Loading auth
  if (authorized === null) return <h2>Checking access...</h2>;

  // ❌ Not owner
  if (!authorized) return <h2>Access Denied 🚫</h2>;

  // ⏳ Loading dashboard
  if (!data) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <h2>Owner Dashboard 📊</h2>

      <div className="card">
        <h3>Total Revenue 💰</h3>
        <p>₹{data.total_revenue}</p>
      </div>

      <div className="card">
        <h3>Total Orders 📦</h3>
        <p>{data.total_orders}</p>
      </div>

      <div className="card">
        <h3>🔥 Fast Selling Products</h3>
        {data.fast_selling_products.map((item, index) => (
          <p key={index}>
            {item.product__name} - {item.total_sold}
          </p>
        ))}
      </div>

      <div className="card">
        <h3>⚠️ Low Stock Items</h3>
        {data.low_stock_products.map((item, index) => (
          <p key={index}>
            {item.name} - {item.quantity} left
          </p>
        ))}
      </div>

      <Link to="/owner-products">
        <button className="button">Manage Products</button>
      </Link>

      <div className="card">
        <h3>📊 Fast Selling Products Chart</h3>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <BarChart
            width={400}
            height={300}
            data={data.fast_selling_products || []}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="product__name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total_sold" fill="#8884d8" />
          </BarChart>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;