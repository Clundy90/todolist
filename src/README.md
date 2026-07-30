# 🚀 React Task Manager (Modular Edition)

A high-performance, test-verified To-Do application built with **React 19**, featuring persistent sessions, multi-user support, an app-level context boundary, and a cleaner hook-based architecture.

## 🏗️ Architecture & Flow

This application follows the **Separation of Concerns** principle. Instead of keeping logic in the components, we use **Custom Hooks** to manage state transitions and data persistence, and a top-level **TodoAppContext** to eliminate prop drilling across the dashboard.

### 1. Data Management (`/hooks`)

- **`useDatabase`**: The "Local Backend." It initializes the global `usersData` and ensures every change is synchronized with `localStorage`.
- **`useAuth`**: Handles identity and security. It manages `isLoggedIn`, validates passwords for existing users, and handles session persistence (refresh protection).
- **`useTasks`**: The engine for Task CRUD (Create, Read, Update, Delete). It manages the `inputValue` and the complex logic of updating nested user objects.
- **`useTodoView`**: Handles UI state. It manages the filtering logic between "Active Tasks" and "History."
- **`TodoAppContext`**: Elevates auth, task, and view state so the dashboard components can read from one shared source.

### 2. Component Structure (`/components`)

- **`Authentication`**: Contains the `Login` logic.
- **`Tasks`**: Features `TaskList` (the container) and `TaskItem` (the individual row).
- **`Header`**: A context-driven navigation bar for greeting users and switching views.
- **`Forms`**: Modular task input handling.
- **`Tasks`**: Task row editing, completion, and deletion are handled through shared context actions.

## 🧪 Testing Suite

This project is verified using **Vitest** and **React Testing Library**. Our integration tests cover:

- ✅ **Login Flow**: Validating credentials and preventing unauthorized access.
- ✅ **Persistence**: Ensuring tasks and sessions survive a browser refresh.
- ✅ **Task CRUD**: Verification that adding and deleting tasks updates the UI correctly.

## 🎨 Design System

The app uses a **layered dashboard CSS system** located in `src/static/css/App.css`.

- **Responsive**: Max-width containers for mobile/desktop compatibility.
- **Interactive**: CSS transitions on button clicks and hover states.
- **Accessible**: High-contrast text colors and clear checkbox sizing.

## 🛠️ Getting Started

1. Clone the repository.
2. Install dependencies: `npm install`.
3. Run the development server: `npm run dev`.
4. Run the test suite: `npm test`.

---

_Status: All Tests Passing (5/5) 🟢_
