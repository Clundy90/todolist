import { useState } from "react";

/**
 * CUSTOM HOOK: useTasks
 * Logic for managing tasks within the usersData object.
 * This keeps the main App.jsx clean and focused on layout.
 */
export function useTasks(usersData, setUsersData, currentUser) {
  const [inputValue, setInputValue] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");

  const userKey = currentUser.trim().toLowerCase();
  const currentTasks = userKey ? usersData[userKey]?.tasks || [] : [];

  // 1. ADD TASK: Logic to create a new task object
  const addTask = (e) => {
    if (e) e.preventDefault();
    const nextTitle = inputValue.trim();
    if (!userKey || !nextTitle) return;

    const newTodo = {
      title: nextTitle,
      completed: false,
      completedDate: null,
    };

    setUsersData((previousData) => ({
      ...previousData,
      [userKey]: {
        ...previousData[userKey],
        tasks: [...(previousData[userKey]?.tasks || []), newTodo],
      },
    }));
    setInputValue("");
  };

  // 2. TOGGLE TASK: Handles completion status and dates
  const toggleComplete = (taskToToggle) => {
    if (!userKey) return;

    setUsersData((previousData) => {
      const tasks = previousData[userKey]?.tasks || [];

      const updatedTasks = tasks.map((todo) => {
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

      return {
        ...previousData,
        [userKey]: { ...previousData[userKey], tasks: updatedTasks },
      };
    });
  };

  const startEditing = (task) => {
    setEditingTask(task);
    setEditedTitle(task.title);
  };

  const cancelEditing = () => {
    setEditingTask(null);
    setEditedTitle("");
  };

  const handleEditChange = (value) => {
    setEditedTitle(value);
  };

  const saveEditedTask = (taskToUpdate) => {
    if (!userKey) return;

    const nextTitle = editedTitle.trim();
    if (!nextTitle) return;

    setUsersData((previousData) => {
      const tasks = previousData[userKey]?.tasks || [];

      const updatedTasks = tasks.map((todo) => {
        if (todo === taskToUpdate) {
          return {
            ...todo,
            title: nextTitle,
          };
        }

        return todo;
      });

      return {
        ...previousData,
        [userKey]: { ...previousData[userKey], tasks: updatedTasks },
      };
    });

    cancelEditing();
  };

  const handleEditSubmit = (e, taskToUpdate) => {
    if (e) e.preventDefault();
    saveEditedTask(taskToUpdate);
  };

  // 3. DELETE TASK: Removes task from the specific user's array
  const deleteTask = (taskToDelete) => {
    if (!userKey) return;

    setUsersData((previousData) => {
      const tasks = previousData[userKey]?.tasks || [];
      const updatedTasks = tasks.filter((todo) => todo !== taskToDelete);

      return {
        ...previousData,
        [userKey]: { ...previousData[userKey], tasks: updatedTasks },
      };
    });

    if (editingTask === taskToDelete) {
      cancelEditing();
    }
  };

  // Return the state and functions to be used in App.jsx
  return {
    inputValue,
    setInputValue,
    currentTasks,
    addTask,
    toggleComplete,
    deleteTask,
    editingTask,
    startEditing,
    cancelEditing,
    editedTitle,
    handleEditChange,
    handleEditSubmit,
  };
}
