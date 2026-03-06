import { useState, useEffect } from "react";

/**
 * CUSTOM HOOK: useDatabase
 * Manages the master usersData object and handles persistence to LocalStorage.
 */
export function useDatabase() {
  const [usersData, setUsersData] = useState(() => {
    const savedData = localStorage.getItem("todoApp_data");
    return savedData ? JSON.parse(savedData) : {};
  });

  // Automatically sync to LocalStorage whenever usersData changes
  useEffect(() => {
    localStorage.setItem("todoApp_data", JSON.stringify(usersData));
  }, [usersData]);

  return [usersData, setUsersData];
}
