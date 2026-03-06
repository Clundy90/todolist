import { useState } from "react";

/**
 * CUSTOM HOOK: useTasks
 * Logic for managing tasks within the usersData object.
 * This keeps the main App.jsx clean and focused on layout.
 */
export function useTasks(usersData, setUsersData, currentUser) {
  const [inputValue, setInputValue] = useState("");

  const userKey = currentUser.toLowerCase();
  const currentTasks = usersData[userKey]?.tasks || [];

  // 1. ADD TASK: Logic to create a new task object
  const addTask = (e) => {
    if (e) e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      title: inputValue,
      completed: false,
      completedDate: null,
    };

    setUsersData({
      ...usersData,
      [userKey]: {
        ...usersData[userKey],
        tasks: [...currentTasks, newTodo],
      },
    });
    setInputValue("");
  };

  // 2. TOGGLE TASK: Handles completion status and dates
  const toggleComplete = (index, filteredTasks) => {
    const taskToToggle = filteredTasks[index];

    const updatedTasks = currentTasks.map((todo) => {
      if (todo === taskToToggle) {
        const done = !todo.completed;
        return {
          ...todo,
          completed: done,
          completedDate: done ? new Date().toLocaleString() : null,
        };
      }
      return todo;
    });

    setUsersData({
      ...usersData,
      [userKey]: { ...usersData[userKey], tasks: updatedTasks },
    });
  };

  // 3. DELETE TASK: Removes task from the specific user's array
  const deleteTask = (index, filteredTasks) => {
    const taskToDelete = filteredTasks[index];
    const updatedTasks = currentTasks.filter((t) => t !== taskToDelete);

    setUsersData({
      ...usersData,
      [userKey]: { ...usersData[userKey], tasks: updatedTasks },
    });
  };

  // Return the state and functions to be used in App.jsx
  return {
    inputValue,
    setInputValue,
    currentTasks,
    addTask,
    toggleComplete,
    deleteTask,
  };
}
