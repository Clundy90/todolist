/**
 * 1. PROPS: These must match EXACTLY what you typed in TaskList.jsx
 * todo: The specific task object {title, completed, completedDate}
 * index: The position in the filtered list
 * onToggle: The function to check/uncheck
 * onDelete: The function to remove the task
 */
export default function TaskItem({ todo, index, onToggle, onDelete }) {
  return (
    // 1. ROW DESIGN: 'list-group-item' with Flexbox to space out content
    <li className="list-group-item d-flex justify-content-between align-items-center bg-transparent border-0 px-0 mb-2">
      <div className="d-flex align-items-center flex-grow-1">
        {/* 2. CHECKBOX: Standard Bootstrap styling */}
        <input
          className="form-check-input me-3"
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(index)}
          style={{ width: "1.5rem", height: "1.5rem", cursor: "pointer" }}
        />

        <div className="task-text">
          {/* 3. CONDITIONAL CLASS: Striking through text if completed */}
          <span
            className={`h5 mb-0 ${todo.completed ? "text-muted text-decoration-line-through" : "fw-semibold text-dark"}`}
          >
            {todo.title}
          </span>

          {/* 4. DATE STAMP: Shows only if the task is finished */}
          {todo.completedDate && (
            <div className="text-muted small">
              <i className="bi bi-clock-history me-1"></i>
              Done: {todo.completedDate}
            </div>
          )}
        </div>
      </div>

      {/* 5. DELETE BUTTON: Uses Bootstrap Icons 'bi-trash3' */}
      <button
        className="btn btn-outline-danger btn-sm border-0 rounded-circle"
        onClick={() => onDelete(index)}
        title="Delete task"
      >
        <i className="bi bi-trash3 fs-5"></i>
      </button>
    </li>
  );
}
