import React from "react";
import { useTodoApp } from "../../context/TodoAppContext";

/**
 * HEADER COMPONENT
 * Renders the top navigation and user greeting.
 */
function Header() {
  const {
    currentUser,
    handleLogout,
    toggleView,
    showHistory,
    totalTasks,
    activeTasks,
    completedTasks,
  } = useTodoApp();

  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">Task workspace</p>
        <h1>Welcome, {currentUser}!</h1>
        <p className="header-copy">
          {totalTasks} total tasks, {activeTasks} active, {completedTasks} in
          history.
        </p>
      </div>

      <div className="header-actions">
        <button onClick={toggleView} className="history-toggle">
          {showHistory ? "Show Active" : "Show History"}
        </button>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
