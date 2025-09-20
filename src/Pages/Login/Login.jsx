import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [user, setUser] = useState({ email: "", password: "" });
  const go = useNavigate();

  const change = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find(
      (u) => u.email === user.email && u.password === user.password
    );

    if (found) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify(found));
      go("/");
    } else {
      alert("Wrong email or password");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input type="email" name="email" placeholder="Email"
          value={user.email} onChange={change} />
        <input type="password" name="password" placeholder="Password"
          value={user.password} onChange={change} />
        <button type="submit">Login</button>
      </form>

      <p className="register-link">
        Don’t have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}
