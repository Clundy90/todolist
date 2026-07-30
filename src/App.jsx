import React from "react";
import "./static/css/App.css";
import "bootstrap/dist/css/bootstrap.min.css";
// --- COMPONENTS ---
import Login from "./components/authentication/Login";
import Header from "./components/header/Header";
import TaskForm from "./components/forms/TaskForm";
import TaskList from "./components/tasks/TaskList";
import { TodoAppProvider, useTodoApp } from "./context/TodoAppContext";

/**
 * APP COMPONENT
 * The central hub that connects data, auth, and task logic hooks to the UI.
 */
function App() {
  return (
    <TodoAppProvider>
      <AppLayout />
    </TodoAppProvider>
  );
}

function AppLayout() {
  const { isLoggedIn, showHistory } = useTodoApp();

  if (!isLoggedIn) {
    return (
      <div className="app-shell auth-shell">
        <Login />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="app-panel">
        <Header />

        <main className="dashboard-grid">
          <section className="hero-card">
            <p className="eyebrow">Daily focus</p>
            <h2>
              {showHistory ? "Review completed work" : "Plan the next move"}
            </h2>
            <p>
              {showHistory
                ? "Use history to scan completed items and keep your active board clean."
                : "Capture tasks quickly, edit in place, and keep the list focused on what matters now."}
            </p>
          </section>

          {!showHistory && <TaskForm />}

          <section className="task-board">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  {showHistory ? "History" : "Current tasks"}
                </p>
                <h3>{showHistory ? "Completed work" : "Active queue"}</h3>
              </div>
            </div>
            <TaskList />
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
