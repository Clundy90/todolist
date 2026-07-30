import React from "react";
import TaskItem from "./TaskItem"; // Import the child component
import { useTodoApp } from "../../context/TodoAppContext";

function TaskList() {
  const { filteredTodos, showHistory } = useTodoApp();

  if (filteredTodos.length === 0) {
    return (
      <div className="empty-state">
        <h3>
          {showHistory ? "No completed tasks yet" : "No active tasks yet"}
        </h3>
        <p>
          {showHistory
            ? "Completed items will appear here once they are checked off."
            : "Add a task above to start building today’s list."}
        </p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {filteredTodos.map((todo, index) => (
        <TaskItem key={index} todo={todo} />
      ))}
    </ul>
  );
}

export default TaskList;
