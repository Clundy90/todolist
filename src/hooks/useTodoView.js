import { useState } from "react";

/**
 * CUSTOM HOOK: useTodoView
 * Manages the UI state for filtering tasks (Active vs. History).
 */
export function useTodoView(currentTasks) {
  const [showHistory, setShowHistory] = useState(false);

  // Derive the filtered list based on the toggle state
  const filteredTodos = currentTasks.filter((todo) =>
    showHistory ? todo.completed : !todo.completed,
  );

  const toggleView = () => setShowHistory((prev) => !prev);

  return {
    showHistory,
    filteredTodos,
    toggleView,
  };
}
