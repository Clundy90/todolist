import React from "react";
import { useTodoApp } from "../../context/TodoAppContext";

/**
 * TASK ITEM COMPONENT
 * Renders a single row for a specific task.
 */
function TaskItem({ todo }) {
  const {
    toggleComplete,
    deleteTask,
    editingTask,
    startEditing,
    cancelEditing,
    editedTitle,
    handleEditChange,
    handleEditSubmit,
  } = useTodoApp();

  const isEditing = editingTask === todo;

  return (
    <li className={`task-item ${todo.completed ? "is-complete" : ""}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo)}
        />
      </label>

      <div className="task-body">
        {isEditing ? (
          <form
            onSubmit={(e) => handleEditSubmit(e, todo)}
            className="task-edit-form"
          >
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => handleEditChange(e.target.value)}
              className="task-edit-input"
              autoFocus
            />
            <div className="task-actions-inline">
              <button type="submit" className="primary-btn">
                Save
              </button>
              <button
                type="button"
                className="secondary-btn"
                onClick={cancelEditing}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <button
              type="button"
              className="task-title"
              onDoubleClick={() => startEditing(todo)}
              onClick={() => startEditing(todo)}
            >
              {todo.title}
            </button>
            {todo.completedDate && (
              <small className="task-meta">
                Completed {todo.completedDate}
              </small>
            )}
          </>
        )}
      </div>

      <div className="task-actions">
        {!isEditing && (
          <button
            type="button"
            className="secondary-btn"
            onClick={() => startEditing(todo)}
          >
            Edit
          </button>
        )}
        <button
          type="button"
          onClick={() => deleteTask(todo)}
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
