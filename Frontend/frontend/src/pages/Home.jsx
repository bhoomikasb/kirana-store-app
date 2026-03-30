import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to Kirana Store 🛒</h1>
      <p>Your daily essentials in one place</p>

      <Link to="/products">
        <button>View Products</button>
      </Link>
    </div>
  );
};

export default Home;