import { useEffect, useState } from "react";
import axios from "axios";
import "./Chat.css";

function Chat({ receiverId }) {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  const token = localStorage.getItem("token");

  // GET MESSAGES
  const fetchMessages = async () => {
    try {
      if (!receiverId) return;

      const res = await axios.get(
        `http://localhost:5000/api/messages/${receiverId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages(res.data);
    } catch (err) {
      console.log("Fetch Error:", err.response?.data || err.message);
    }
  };

  // LOAD MESSAGES WHEN USER CHANGES
  useEffect(() => {
    if (!receiverId) return;

    fetchMessages();
  }, [receiverId]);

  // SEND MESSAGE
  const sendMessage = async () => {
    try {
      if (!receiverId) return;
      if (!text.trim()) return;

      await axios.post(
        "http://localhost:5000/api/messages/send",
        {
          receiver: receiverId,
          text: text.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setText("");
      fetchMessages();
    } catch (err) {
      console.log("Send Error:", err.response?.data || err.message);
    }
  };

  return (
    <div className="chat-box">

      {/* MESSAGES */}
      <div style={{ height: "300px", overflowY: "auto", padding: "10px" }}>
        {messages.length === 0 ? (
          <p>No messages yet</p>
        ) : (
          messages.map((msg) => (
            <div key={msg._id} style={{ margin: "6px 0" }}>
              {msg.text}
            </div>
          ))
        )}
      </div>

      {/* INPUT */}
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
          style={{ flex: 1, padding: "10px" }}
        />

        <button onClick={sendMessage}>
          Send
        </button>
      </div>

    </div>
  );
}

export default Chat;