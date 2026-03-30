import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
  API.post("login/", {
    username,
    password
  }, {
    withCredentials: true   // 🔥 ensure cookies are sent
  })
    .then((res) => {
      alert("Login successful ✅");

      if (res.data.role === "owner") {
        navigate("/dashboard");
      } else {
        navigate("/products");
      }
      window.location.reload();
    })
    .catch(() => alert("Invalid credentials ❌"));
};

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <p>
        New user? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default Login;