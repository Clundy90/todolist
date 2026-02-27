// 1. TOOLS: 'render' to start app, 'screen' to find stuff, 'fireEvent' to act
import { render, screen, fireEvent } from "@testing-library/react";
// 2. RUNNER: 'describe' groups tests, 'it' is the test, 'expect' is the check
import { describe, it, expect, beforeEach, vi } from "vitest";
// 3. COMPONENT: The main App
import App from "./App";

describe("App Integration Flow", () => {
  // 4. RESET: Clear memory before each test so they don't interfere
  beforeEach(() => {
    localStorage.clear();
    // 5. MOCK ALERT: Prevents the test from stopping if an alert pops up
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  // --- TEST 1: THE LOGIN FLOW (FIXED) ---
  it("allows a user to log in and reach the dashboard", () => {
    // 6. RENDER: Load the app
    render(<App />);

    // 7. FIND INPUT: Get the username box
    const userInput = screen.getByPlaceholderText(/Type your name.../i);
    // 8. FIND BUTTON: Get the login button
    const loginBtn = screen.getByRole("button", {
      name: /Sign In \/ Register/i,
    });

    // 9. ACTION: Type "Gemini"
    fireEvent.change(userInput, { target: { value: "Gemini" } });
    // 10. ACTION: Click Login
    fireEvent.click(loginBtn);

    // 11. THE FIX: We changed "Hello" to "Welcome" because that is what's in your Header.
    // We also use { exact: false } which tells the test:
    // "Find this word even if there are other words or spaces around it."
    const welcomeMsg = screen.getByText(/Welcome/i, { exact: false });

    // 12. ASSERT: If 'Welcome' is on the screen, the test passes!
    expect(welcomeMsg).toBeInTheDocument();
  });

  // --- TEST 2: ADDING A TASK ---
  it("adds a new task item to the list", () => {
    render(<App />);

    // Quick login to reach the dashboard
    fireEvent.change(screen.getByPlaceholderText(/Type your name.../i), {
      target: { value: "User1" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Sign In \/ Register/i }),
    );

    // 13. FIND FORM: Grab the task input
    const taskInput = screen.getByPlaceholderText(/What needs to be done\?/i);
    // 14. FIND ADD BUTTON: Grab the add button
    const addBtn = screen.getByRole("button", { name: /Add Task/i });

    // 15. ACTION: Add a test task
    fireEvent.change(taskInput, { target: { value: "Learn React Testing" } });
    fireEvent.click(addBtn);

    // 16. CHECK: Does the task appear?
    const newTask = screen.getByText("Learn React Testing");
    // 17. ASSERT: Confirm it is visible
    expect(newTask).toBeInTheDocument();
  });

  // --- TEST 3: PASSWORD SECURITY ---
  it("prevents login if the password for an existing user is missing", () => {
    // 18. PRE-LOAD: Put a locked user into the fake storage
    const fakeData = {
      secureuser: { tasks: [], password: "Secret123" },
    };
    localStorage.setItem("todoApp_data", JSON.stringify(fakeData));

    render(<App />);

    // 19. ATTEMPT: Try to log in as 'secureuser' without a password
    fireEvent.change(screen.getByPlaceholderText(/Type your name.../i), {
      target: { value: "secureuser" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Sign In \/ Register/i }),
    );

    // 20. CHECK: We check that "Welcome" is NOT on the screen
    const welcomeMsg = screen.queryByText(/Welcome/i);
    // 21. ASSERT: 'welcomeMsg' should be null because login failed
    expect(welcomeMsg).not.toBeInTheDocument();
    // 22. ASSERT: Ensure the alert was triggered
    expect(window.alert).toHaveBeenCalled();
  });
});
