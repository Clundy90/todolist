import React from "react";
import { useTodoApp } from "../../context/TodoAppContext";

/**
 * LOGIN COMPONENT
 * Handles username and password inputs.
 * Removed 'required' from password to allow JS validation to trigger test alerts.
 */
function Login() {
  const {
    currentUser,
    setCurrentUser,
    currentPassword,
    setCurrentPassword,
    handleLogin,
  } = useTodoApp();

  return (
    <div className="auth-screen">
      <section className="auth-panel login-container">
        <p className="eyebrow">Personal productivity hub</p>
        <h1>Login or Register</h1>
        <p className="auth-copy">
          Pick up where you left off and keep your tasks synced locally.
        </p>
        <form onSubmit={handleLogin} className="auth-form">
          <input
            type="text"
            placeholder="Type your name..."
            value={currentUser}
            onChange={(e) => setCurrentUser(e.target.value)}
            className="form-control w-100"
            required
          />
          <input
            type="password"
            placeholder="Type your password..."
            className="form-control w-100 mt-3 mb-3"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <button type="submit" className="primary-btn">
            Sign In / Register
          </button>
        </form>
      </section>
    </div>
  );
}

export default Login;
