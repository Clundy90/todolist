import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import App from "../App";

describe("App Integration Flow", () => {
  beforeEach(() => {
    localStorage.clear();
    // Spy on window.alert so we can verify it's called
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  it("allows a user to log in and reach the dashboard", () => {
    render(<App />);
    const userInput = screen.getByPlaceholderText(/Type your name.../i);
    const passInput = screen.getByPlaceholderText(/Type your password.../i);
    const loginBtn = screen.getByRole("button", {
      name: /Sign In \/ Register/i,
    });

    fireEvent.change(userInput, { target: { value: "Gemini" } });
    fireEvent.change(passInput, { target: { value: "password123" } });
    fireEvent.click(loginBtn);

    const welcomeMsg = screen.getByText(/Welcome/i, { exact: false });
    expect(welcomeMsg).toBeInTheDocument();
  });

  it("adds a new task item to the list", () => {
    render(<App />);

    // Login
    fireEvent.change(screen.getByPlaceholderText(/Type your name.../i), {
      target: { value: "User1" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Sign In \/ Register/i }),
    );

    // Add Task
    const taskInput = screen.getByPlaceholderText(/Add a new task.../i);
    const addBtn = screen.getByRole("button", { name: /^Add$/i });

    fireEvent.change(taskInput, { target: { value: "Learn React Testing" } });
    fireEvent.click(addBtn);

    const newTask = screen.getByText("Learn React Testing");
    expect(newTask).toBeInTheDocument();
  });

  it("prevents login if the password for an existing user is missing", () => {
    // Pre-load a user
    const fakeData = {
      secureuser: { tasks: [], password: "Secret123" },
    };
    localStorage.setItem("todoApp_data", JSON.stringify(fakeData));

    render(<App />);

    // Attempt login with no password
    fireEvent.change(screen.getByPlaceholderText(/Type your name.../i), {
      target: { value: "secureuser" },
    });
    // This empty change + the removed 'required' attr allows the alert to trigger
    fireEvent.change(screen.getByPlaceholderText(/Type your password.../i), {
      target: { value: "" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: /Sign In \/ Register/i }),
    );

    const welcomeMsg = screen.queryByText(/Welcome/i);
    expect(welcomeMsg).not.toBeInTheDocument();
    expect(window.alert).toHaveBeenCalled();
  });
});
