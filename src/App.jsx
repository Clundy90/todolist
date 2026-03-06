import React from "react";
import "./static/css/App.css";

// --- COMPONENTS ---
import Login from "./components/authentication/Login";
import Header from "./components/header/Header";
import TaskForm from "./components/forms/TaskForm";
import TaskList from "./components/tasks/TaskList";

// --- CUSTOM HOOKS ---
import { useDatabase } from "./hooks/useDatabase";
import { useAuth } from "./hooks/useAuth";
import { useTasks } from "./hooks/useTasks";
import { useTodoView } from "./hooks/useTodoView";

/**
 * APP COMPONENT
 * The central hub that connects data, auth, and task logic hooks to the UI.
 */
function App() {
  // 1. Initialize the master database state and sync it to LocalStorage
  const [usersData, setUsersData] = useDatabase();

  // 2. Initialize the authentication logic (currentUser, isLoggedIn, handleLogin)
  const auth = useAuth(usersData, setUsersData);

  // 3. Initialize the task operations (addTask, toggleComplete, deleteTask)
  const tasks = useTasks(usersData, setUsersData, auth.currentUser);

  // 4. Initialize the view filtering logic (showHistory, filteredTodos)
  const view = useTodoView(tasks.currentTasks);

  // 5. SECURITY GATE: If not logged in, show only the Login component
  if (!auth.isLoggedIn) {
    return (
      <Login
        user={auth.currentUser}
        setUser={auth.setCurrentUser}
        password={auth.currentPassword}
        setPassword={auth.setCurrentPassword}
        onLogin={auth.handleLogin}
      />
    );
  }

  // 6. DASHBOARD RENDER: The main application layout
  return (
    <div className="app-container">
      {/* Header handles user info and view/session toggles */}
      <Header
        user={auth.currentUser}
        onLogout={auth.handleLogout}
        /* Added className="history-toggle" for the CSS to target */
        onToggleHistory={view.toggleView}
        isShowingHistory={view.showHistory}
      />

      <main>
        <h1>My To-Do List</h1>

        {/* Only show the Add Task form if we are not in History mode */}
        {!view.showHistory && (
          <TaskForm
            inputValue={tasks.inputValue}
            setInputValue={tasks.setInputValue}
            onAddTask={tasks.addTask}
          />
        )}

        <section>
          <h2>{view.showHistory ? "History" : "Current Tasks"}</h2>
          {/* TaskList receives the filtered list and mutation functions */}
          <TaskList
            tasks={view.filteredTodos}
            onToggle={(index) =>
              tasks.toggleComplete(index, view.filteredTodos)
            }
            onDelete={(index) => tasks.deleteTask(index, view.filteredTodos)}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
