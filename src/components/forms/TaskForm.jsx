import React from "react";
import { useTodoApp } from "../../context/TodoAppContext";

/**
 * TASK FORM COMPONENT
 * Restoring the clean HTML and comments.
 */
function TaskForm() {
  const { inputValue, setInputValue, addTask } = useTodoApp();

  return (
    <section className="form-section task-form-card">
      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="task-input"
        />
        <button type="submit" className="primary-btn">
          Add
        </button>
      </form>
    </section>
  );
}

export default TaskForm;
