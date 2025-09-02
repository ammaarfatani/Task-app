import { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";

function App() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState(""); 
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      await new Promise((res) => setTimeout(res, 800)); 

      const res = await axios.get("http://localhost:5000/api/tasks", {
        params: { limit: 20, status: query || undefined },
      });

      setTasks(res.data.items);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks, retry]);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "done":
        return "green";
      case "doing":
        return "orange";
      case "todo":
        return "#007bff";
      default:
        return "black";
    }
  };

  const taskList = useMemo(() => {
    return tasks.map((t) => (
      <li
        key={t._id}
        style={{
          padding: "12px",
          marginBottom: "8px",
          border: "1px solid #ddd",
          borderRadius: "8px",
          backgroundColor: "#fff",
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        }}
      >
        <strong>{t.title}</strong> <br />
        Status:{" "}
        <span style={{ color: getStatusColor(t.status), fontWeight: "bold" }}>
          {t.status}
        </span>{" "}
        <br />
        Priority: <span>{t.priority}</span>
      </li>
    ));
  }, [tasks]);

  const handleSearch = () => {
    setQuery(search);
  };

  return (
    <div
      style={{
        padding: 20,
        fontFamily: "Arial, sans-serif",
        maxWidth: 600,
        margin: "0 auto",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>📋 Task List</h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Filter by status (todo/doing/done)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: 10,
            border: "1px solid #ccc",
            borderRadius: "8px",
            outline: "none",
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "10px 16px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {loading ? (
        <div
          style={{
            textAlign: "center",
            margin: "40px 0",
          }}
        >
          <div
            style={{
              width: "50px",
              height: "50px",
              border: "5px solid #ccc",
              borderTop: "5px solid #007bff",
              borderRadius: "50%",
              margin: "0 auto 15px",
              animation: "spin 1s linear infinite",
            }}
          />
          <p>Loading tasks...</p>
          <style>
            {`@keyframes spin { 
                from { transform: rotate(0deg); } 
                to { transform: rotate(360deg); } 
            }`}
          </style>
        </div>
      ) : error ? (
        <div style={{ textAlign: "center", margin: "20px 0" }}>
          <p style={{ color: "red" }}>{error}</p>
          <button
            onClick={() => setRetry((c) => c + 1)}
            style={{
              padding: "8px 16px",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Retry
          </button>
        </div>
      ) : tasks.length === 0 ? (
        <p style={{ textAlign: "center" }}>No tasks found</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>{taskList}</ul>
      )}
    </div>
  );
}

export default App;
