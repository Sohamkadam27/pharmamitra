import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

  const checkHealth = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/health`);
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (error) {
      setResponse("Backend not reachable.");
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setResponse(data.response || JSON.stringify(data));
    } catch (error) {
      setResponse("Error sending message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>🏥 PharmaMitra</h1>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={checkHealth}>Check Backend Health</button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Type medicine order..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ padding: "8px", width: "300px" }}
        />
        <button onClick={sendMessage} style={{ marginLeft: "10px" }}>
          Send
        </button>
      </div>

      {loading && <p>Loading...</p>}

      <pre
        style={{
          background: "#f4f4f4",
          padding: "15px",
          borderRadius: "8px",
        }}
      >
        {response}
      </pre>
    </div>
  );
}

export default App;