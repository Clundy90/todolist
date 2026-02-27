// Props: filteredTodos (the list), onToggle (checkbox logic), onDelete (remove logic), title (heading text)
// 1. IMPORT: This component loops and creates multiple TaskItem components
import TaskItem from "./TaskItem";

export default function TaskList({ title, filteredTodos, onToggle, onDelete }) {
  return (
    <div className="task-list-section">
      {/* 2. DYNAMIC TITLE: Changes based on whether we are in 'Active' or 'History' */}
      <h5 className="text-uppercase small fw-bold text-muted mb-3">{title}</h5>

      {/* 3. LIST GROUP: 'list-group-flush' removes the outer borders for a cleaner look */}
      <ul className="list-group list-group-flush">
        {/* 4. EMPTY STATE: If there are no tasks, show a friendly message */}
        {filteredTodos.length === 0 && (
          <div className="text-center py-5">
            <i
              className="bi bi-clipboard-check text-muted"
              style={{ fontSize: "2rem" }}
            ></i>
            <p className="text-muted mt-2">Nothing to see here yet!</p>
          </div>
        )}

        {/* 5. THE LOOP: Maps through the array to generate each row */}
        {filteredTodos.map((todo, index) => (
          <TaskItem
            key={index}
            todo={todo}
            index={index}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}
