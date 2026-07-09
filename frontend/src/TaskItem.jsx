import React, { useState } from "react";

function TaskItem({ task, onDelete, onUpdateText, onToggleComplete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleSave = () => {
    if (!newText.trim()) {
      alert("Task cannot be empty!");
      return;
    }
    onUpdateText(task._id, newText);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setNewText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <li style={styles.listItem}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task._id, !task.completed)}
        style={styles.checkbox}
      />

      {isEditing ? (
        <>
          <input
            style={styles.editInput}
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <button style={styles.saveBtn} onClick={handleSave}>
            Save
          </button>
          <button
            style={styles.cancelBtn}
            onClick={() => {
              setNewText(task.text);
              setIsEditing(false);
            }}
          >
            Cancel
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              ...styles.taskText,
              textDecoration: task.completed ? "line-through" : "none",
              color: task.completed ? "#999" : "#2c3e50",
            }}
          >
            {task.text}
          </span>
          <button style={styles.editBtn} onClick={() => setIsEditing(true)}>
            Edit
          </button>
          <button style={styles.deleteBtn} onClick={() => onDelete(task._id)}>
            Delete
          </button>
        </>
      )}
    </li>
  );
}

const styles = {
  listItem: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#f0f2f8",
    padding: "10px 14px",
    borderRadius: "8px",
    marginBottom: "8px",
  },
  checkbox: {
    width: "16px",
    height: "16px",
    cursor: "pointer",
    flexShrink: 0,
  },
  taskText: {
    flex: 1,
    wordBreak: "break-word",
  },
  editInput: {
    flex: 1,
    padding: "6px 8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  editBtn: {
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
    background: "#4361ee",
    color: "#fff",
    fontSize: "13px",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
    background: "#e63946",
    color: "#fff",
    fontSize: "13px",
    cursor: "pointer",
  },
  saveBtn: {
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
    background: "#2a9d8f",
    color: "#fff",
    fontSize: "13px",
    cursor: "pointer",
  },
  cancelBtn: {
    padding: "6px 10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    background: "#fff",
    color: "#555",
    fontSize: "13px",
    cursor: "pointer",
  },
};

export default TaskItem;
