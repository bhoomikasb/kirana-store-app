import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const navigate = useNavigate();

const handleRegister = () => {
  if (!username || !password) {
    alert("Please fill all fields");
    return;
  }

  API.post("register/", {
    username,
    password,
    role
  }, {
    withCredentials: true
  })
    .then(() => {
      alert("Registered successfully ✅");
      navigate("/login");
    })
    .catch((err) => {
      alert(err.response?.data?.error || "Error registering ❌");
    });
};

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Register</h2>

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

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="customer">Customer</option>
        <option value="owner">Owner</option>
      </select>

      <br /><br />

      <button onClick={handleRegister}>Register</button>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default Register;