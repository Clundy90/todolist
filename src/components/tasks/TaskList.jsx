import React from "react";
import TaskItem from "./TaskItem"; // Import the child component

function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p>No tasks to show!</p>;
  }

  return (
    <ul>
      {tasks.map((todo, index) => (
        <TaskItem
          key={index}
          todo={todo}
          // We pass the index to the toggle/delete functions here
          onToggle={() => onToggle(index)}
          onDelete={() => onDelete(index)}
        />
      ))}
    </ul>
  );
}

export default TaskList;
