import React from "react";
import { useNavigate } from "react-router-dom";
import "./UserCard.css";

export default function UserCard({ user }) {
  const go = useNavigate();

  return (
    <div className="user-card">
      <h4>{user.name}</h4>
      <p><strong>Username:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>City:</strong> {user.address.city}</p>

  
      <button
        className="btn btn-primary mt-2"
        onClick={() => go(`/users/${user.id}`)}
      >
        Detail
      </button>
    </div>
  );
}
