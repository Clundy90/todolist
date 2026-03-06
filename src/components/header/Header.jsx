import React from "react";

/**
 * HEADER COMPONENT
 * Renders the top navigation and user greeting.
 */
function Header({ user, onLogout, onToggleHistory, isShowingHistory }) {
  return (
    <header>
      {/* Greets the user; essential for the integration tests */}
      <span>Welcome, {user}!</span>

      <div>
        {/* Toggle button to switch between Active tasks and History */}
        <button onClick={onToggleHistory} className="history-toggle">
          {isShowingHistory ? "Show Active" : "Show History"}
        </button>

        {/* Logout button to end the session */}
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
