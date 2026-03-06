import React from "react";

/**
 * TASK FORM COMPONENT
 * Restoring the clean HTML and comments.
 */
function TaskForm({ inputValue, setInputValue, onAddTask }) {
  return (
    <section className="form-section">
      <form onSubmit={onAddTask}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={inputValue}
          // This updates the state back in App.jsx
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default TaskForm;
