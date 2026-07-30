import React, { createContext, useContext } from "react";

import { useAuth } from "../hooks/useAuth";
import { useDatabase } from "../hooks/useDatabase";
import { useTasks } from "../hooks/useTasks";
import { useTodoView } from "../hooks/useTodoView";

const TodoAppContext = createContext(null);

export function TodoAppProvider({ children }) {
  const [usersData, setUsersData] = useDatabase();
  const auth = useAuth(usersData, setUsersData);
  const tasks = useTasks(usersData, setUsersData, auth.currentUser);
  const view = useTodoView(tasks.currentTasks);

  const totalTasks = tasks.currentTasks.length;
  const activeTasks = tasks.currentTasks.filter(
    (todo) => !todo.completed,
  ).length;
  const completedTasks = tasks.currentTasks.filter(
    (todo) => todo.completed,
  ).length;

  return (
    <TodoAppContext.Provider
      value={{
        usersData,
        setUsersData,
        ...auth,
        ...tasks,
        ...view,
        totalTasks,
        activeTasks,
        completedTasks,
      }}
    >
      {children}
    </TodoAppContext.Provider>
  );
}

export function useTodoApp() {
  const context = useContext(TodoAppContext);

  if (!context) {
    throw new Error("useTodoApp must be used inside a TodoAppProvider");
  }

  return context;
}
