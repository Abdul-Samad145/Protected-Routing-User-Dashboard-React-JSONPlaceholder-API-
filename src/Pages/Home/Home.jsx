import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import UserCard from "../User/UserCard";
import "./Home.css";

export default function Home() {
  const [users, setUsers] = useState([]);
  const currentUser = JSON.parse(localStorage.getItem("currentUser")); // ✅ FIXED

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch(() => console.log("Error loading users"));
  }, []);

  return (
    <div className="container mt-4">
      {currentUser?.name && (
        <div
          style={{
            textAlign: "right",
            padding: "10px",
            fontWeight: "bold",
          }}
        >
          Welcome, {currentUser.name}
        </div>
      )}

      <h2 className="text-center mb-4">Users List</h2>

      <div className="row">
        {users.map((user) => (
          <div key={user.id} className="col-md-4 mb-3">
            <UserCard user={user} />
          </div>
        ))}
      </div>

      <Outlet />
    </div>
  );
}
