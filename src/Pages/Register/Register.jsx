import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const [user, setUser] = useState({ username: "", email: "", password: "" });
  const go = useNavigate();

  const change = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    if (!user.username || !user.email || !user.password) {
      return alert("Fill all fields");
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find((u) => u.email === user.email);
    if (exists) return alert("User already registered");

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!");
    go("/login");
  };

  return (
    <div className="register-container">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input type="text" name="username" placeholder="Username"
          value={user.username} onChange={change} />
        <input type="email" name="email" placeholder="Email"
          value={user.email} onChange={change} />
        <input type="password" name="password" placeholder="Password"
          value={user.password} onChange={change} />
        <button type="submit">Register</button>

        <p className="login-link">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </form>
    </div>
  );
}
