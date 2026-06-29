import "./Dashboard.css";
import { useState } from "react";
import Chat from "../components/Chat";

function Dashboard() {
  const [selectedUser, setSelectedUser] = useState(null);

  // TEMP USERS (later backend se aayenge)
  const users = [
    { _id: "1", name: "Amit" },
    { _id: "2", name: "Rahul" },
    { _id: "3", name: "Neha" },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">

        <h1>💬 Chat App</h1>

        <p>Select user to start chat</p>

        {/* USER LIST */}
        <div style={{ marginTop: "20px" }}>
          {users.map((user) => (
            <div
              key={user._id}
              onClick={() => setSelectedUser(user)}
              style={{
                padding: "10px",
                margin: "5px",
                background: selectedUser?._id === user._id ? "#2563eb" : "#eee",
                color: selectedUser?._id === user._id ? "#fff" : "#000",
                cursor: "pointer",
                borderRadius: "6px"
              }}
            >
              {user.name}
            </div>
          ))}
        </div>

        {/* CHAT AREA */}
        <div style={{ marginTop: "20px" }}>
          {selectedUser ? (
            <Chat receiverId={selectedUser._id} />
          ) : (
            <p>Select a user to start chatting</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;