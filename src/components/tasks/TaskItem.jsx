import React from "react";

/**
 * TASK ITEM COMPONENT
 * Renders a single row for a specific task.
 */
function TaskItem({ todo, onToggle, onDelete }) {
  return (
    <li>
      {/* Checkbox to mark as done/undone */}
      <input type="checkbox" checked={todo.completed} onChange={onToggle} />

      {/* Task text; applies strike-through if completed */}
      <span
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
        }}
      >
        {todo.title}
      </span>

      {/* Shows the completion timestamp if available */}
      {todo.completedDate && (
        <small
          style={{ color: "gray", fontSize: "0.7rem", marginRight: "10px" }}
        >
          {todo.completedDate}
        </small>
      )}

      {/* Delete button with the specific class for red styling */}
      <button onClick={onDelete} className="delete-btn">
        Delete
      </button>
    </li>
  );
}

export default TaskItem;
