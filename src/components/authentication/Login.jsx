import React from "react";

/**
 * LOGIN COMPONENT
 * Handles username and password inputs.
 * Removed 'required' from password to allow JS validation to trigger test alerts.
 */
function Login({ user, setUser, password, setPassword, onLogin }) {
  return (
    <div className="login-container">
      <h1>Login or Register</h1>
      <form onSubmit={onLogin}>
        {/* Username: Still required for basic UX */}
        <input
          type="text"
          placeholder="Type your name..."
          value={user}
          onChange={(e) => setUser(e.target.value)}
          required
        />
        {/* Password: Not required so handleLogin can trigger the error alert */}
        <input
          type="password"
          placeholder="Type your password..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Sign In / Register</button>
      </form>
    </div>
  );
}

export default Login;
