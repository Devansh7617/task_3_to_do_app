import React, { useEffect, useState } from "react";
import axios from "axios";
import TaskItem from "./TaskItem.jsx";

const API_URL = "http://localhost:5000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch tasks from backend on load
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = () => {
    axios
      .get(`${API_URL}/tasks`)
      .then((res) => setTasks(res.data))
      .catch((err) => console.error("Error fetching tasks:", err));
  };

  // CREATE - Add new task
  const addTask = () => {
    if (!text.trim()) {
      alert("Task cannot be empty!");
      return;
    }
    setLoading(true);
    axios
      .post(`${API_URL}/add`, { text })
      .then((res) => {
        setTasks((prev) => [res.data, ...prev]);
        setText("");
      })
      .catch((err) => console.error("Error adding task:", err))
      .finally(() => setLoading(false));
  };

  // UPDATE - Edit task text
  const updateTaskText = (id, newText) => {
    axios
      .put(`${API_URL}/update/${id}`, { text: newText })
      .then((res) => {
        setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      })
      .catch((err) => console.error("Error updating task:", err));
  };

  // UPDATE - Toggle completed status
  const toggleComplete = (id, completed) => {
    axios
      .put(`${API_URL}/update/${id}`, { completed })
      .then((res) => {
        setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)));
      })
      .catch((err) => console.error("Error updating task:", err));
  };

  // DELETE - Remove a task
  const deleteTask = (id) => {
    axios
      .delete(`${API_URL}/delete/${id}`)
      .then(() => {
        setTasks((prev) => prev.filter((t) => t._id !== id));
      })
      .catch((err) => console.error("Error deleting task:", err));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>📝 MERN To-Do App</h1>

        <div style={styles.inputRow}>
          <input
            style={styles.input}
            type="text"
            placeholder="Enter a new task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button style={styles.button} onClick={addTask} disabled={loading}>
            {loading ? "Adding..." : "Add Task"}
          </button>
        </div>

        <ul style={styles.list}>
          {tasks.length === 0 && (
            <p style={styles.empty}>No tasks yet. Add one above!</p>
          )}
          {tasks.map((t) => (
            <TaskItem
              key={t._id}
              task={t}
              onDelete={deleteTask}
              onUpdateText={updateTaskText}
              onToggleComplete={toggleComplete}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "60px",
    background: "#f4f6fb",
    fontFamily: "'Segoe UI', Arial, sans-serif",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    padding: "32px",
    width: "460px",
  },
  heading: {
    textAlign: "center",
    marginBottom: "24px",
    color: "#2c3e50",
  },
  inputRow: {
    display: "flex",
    gap: "8px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  button: {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    background: "#4361ee",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  empty: {
    textAlign: "center",
    color: "#999",
  },
};

export default App;
