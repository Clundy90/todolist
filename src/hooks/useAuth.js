import { useState, useEffect } from "react";

/**
 * CUSTOM HOOK: useAuth
 * Manages user session, login validation, and logout functionality.
 */
export function useAuth(usersData, setUsersData) {
  // Initialize state from LocalStorage to persist sessions on refresh
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem("todoApp_currentUser") || "";
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("todoApp_isLoggedIn") === "true";
  });

  const [currentPassword, setCurrentPassword] = useState("");

  // Sync session state to LocalStorage
  useEffect(() => {
    localStorage.setItem("todoApp_isLoggedIn", isLoggedIn);
    localStorage.setItem("todoApp_currentUser", currentUser);
  }, [isLoggedIn, currentUser]);

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    const username = currentUser.trim().toLowerCase();

    if (username) {
      const existingUser = usersData[username];

      // Password Validation
      if (existingUser) {
        if (!currentPassword || currentPassword !== existingUser.password) {
          window.alert("incorrect login information");
          return;
        }
      } else {
        // Register new user
        setUsersData((prev) => ({
          ...prev,
          [username]: { tasks: [], password: currentPassword },
        }));
      }
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser("");
    setCurrentPassword("");
    localStorage.removeItem("todoApp_isLoggedIn");
    localStorage.removeItem("todoApp_currentUser");
  };

  return {
    currentUser,
    setCurrentUser,
    isLoggedIn,
    currentPassword,
    setCurrentPassword,
    handleLogin,
    handleLogout,
  };
}
