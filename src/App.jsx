// 1. BOOTSTRAP IMPORTS: Necessary for the professional UI and Icons
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useState, useEffect } from "react";
import "./App.css";

// 2. COMPONENT IMPORTS: Bringing in the modular parts of our app
import Login from "./Login";
import Header from "./Header";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

function App() {
  /* --- ZONE 1: STATE (Memory) --- */

  // 3. PERSISTENT STORAGE: Grabs the data object from the browser.
  // It turns the JSON string back into a Javascript Object so we can use it.
  const [usersData, setUsersData] = useState(() => {
    const savedData = localStorage.getItem("todoApp_data");
    return savedData ? JSON.parse(savedData) : {};
  });

  // 4. UI TRACKERS: These hold the "temporary" info like what's typed in boxes
  const [currentUser, setCurrentUser] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [showHistory, setShowHistory] = useState(false);

  /* --- ZONE 2: AUTO-SAVING --- */

  // 5. THE SYNC: Whenever 'usersData' changes (adding/deleting tasks),
  // this effect runs to save the new version to LocalStorage.
  useEffect(() => {
    localStorage.setItem("todoApp_data", JSON.stringify(usersData));
  }, [usersData]);

  /* --- ZONE 3: THE ACTIONS --- */

  // 6. LOGIN LOGIC: This is the security gatekeeper.
  const handleLogin = (e) => {
    e.preventDefault();
    const username = currentUser.trim().toLowerCase(); // Normalize text to avoid "Joe" vs "joe" issues

    if (username) {
      const existingUser = usersData[username];

      // 7. PASSWORD SECURITY CHECK:
      // If the account exists, we MUST verify the password.
      if (existingUser && existingUser.password) {
        // Strict match: If input password doesn't match stored password, stop here.
        if (currentPassword !== existingUser.password) {
          alert("❌ Access Denied: Incorrect password for this account.");
          return;
        }
      }
      // 8. REGISTRATION: If user doesn't exist, we create the account and save the password.
      else if (!existingUser) {
        setUsersData({
          ...usersData,
          [username]: { tasks: [], password: currentPassword },
        });
      }

      // If checks pass, we let them in.
      setIsLoggedIn(true);
    }
  };

  // 9. LOGOUT: Flips the login switch and wipes the password from temporary memory.
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPassword("");
    setShowHistory(false);
  };

  /* --- DATA HELPERS --- */

  // 10. TASK SELECTOR: Looks at the usersData object and finds the 'tasks' array
  // for the logged-in name. If they have no tasks yet, it defaults to [].
  const currentTasks = usersData[currentUser.toLowerCase()]?.tasks || [];

  // 11. ADDING A TASK: Creates the object and saves it into the specific user's folder.
  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue) return;

    const newTodo = {
      title: inputValue,
      completed: false,
      completedDate: null,
    };

    setUsersData({
      ...usersData,
      [currentUser.toLowerCase()]: {
        ...usersData[currentUser.toLowerCase()],
        tasks: [...currentTasks, newTodo],
      },
    });
    setInputValue("");
  };

  // 12. TOGGLE/DELETE: These find the specific task and update the master object.
  const toggleComplete = (index) => {
    const taskToToggle = filteredTodos[index];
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
      [currentUser.toLowerCase()]: {
        ...usersData[currentUser.toLowerCase()],
        tasks: updatedTasks,
      },
    });
  };

  const deleteTask = (index) => {
    const taskToDelete = filteredTodos[index];
    const updatedTasks = currentTasks.filter((t) => t !== taskToDelete);
    setUsersData({
      ...usersData,
      [currentUser.toLowerCase()]: {
        ...usersData[currentUser.toLowerCase()],
        tasks: updatedTasks,
      },
    });
  };

  /* --- ZONE 4: RENDER --- */

  // 13. DATA PREP: Calculates the filtered list and counts for the UI.
  const filteredTodos = currentTasks.filter((todo) =>
    showHistory ? todo.completed : !todo.completed,
  );

  const counts = {
    active: currentTasks.filter((t) => !t.completed).length,
    history: currentTasks.filter((t) => t.completed).length,
  };

  // 14. LOGIN VIEW: Rendered if isLoggedIn is false.
  if (!isLoggedIn) {
    return (
      <Login
        user={currentUser}
        setUser={setCurrentUser}
        password={currentPassword}
        setPassword={setCurrentPassword}
        onLogin={handleLogin}
      />
    );
  }

  // 15. DASHBOARD VIEW: The main colorful app.
  return (
    // 'main-gradient-bg' is defined in App.css for the color look.
    <div className="main-gradient-bg min-vh-100 py-5">
      <div className="container" style={{ maxWidth: "700px" }}>
        <Header
          currentUser={currentUser}
          onLogout={handleLogout}
          showHistory={showHistory}
          setShowHistory={setShowHistory}
          counts={counts}
        />

        {/* 'glass-card' creates the semi-transparent professional look */}
        <div className="card glass-card shadow-lg p-4 border-0 mt-3 text-dark">
          <h1 className="h3 mb-4 text-center text-primary fw-bold">
            Create your own to do list
          </h1>

          {!showHistory && (
            <TaskForm
              inputValue={inputValue}
              setInputValue={setInputValue}
              onAddTask={addTask}
            />
          )}

          <div className="mt-4">
            <TaskList
              title={showHistory ? "Archive / History" : "Current Tasks"}
              filteredTodos={filteredTodos}
              onToggle={toggleComplete}
              onDelete={deleteTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
