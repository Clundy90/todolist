// 1. REACT IMPORT: Needed to track the visibility state of the password
import { useState } from "react";

export default function Login({
  user,
  setUser,
  password,
  setPassword,
  onLogin,
}) {
  // 2. STATE: showPassword starts as 'false' so the dots appear by default
  const [showPassword, setShowPassword] = useState(false);

  // 3. TOGGLE FUNCTION: Flips the boolean when the eye icon is clicked
  const toggleVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-gradient-bg vh-100 d-flex align-items-center justify-content-center">
      <div
        className="card shadow-lg border-0"
        style={{ width: "100%", maxWidth: "400px", borderRadius: "15px" }}
      >
        <div className="card-body p-5">
          <h1 className="text-center h4 mb-4 fw-bold text-dark">
            Create your own to do list
          </h1>

          <form onSubmit={onLogin}>
            {/* --- USERNAME SECTION --- */}
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted">
                Username
              </label>
              <input
                className="form-control form-control-lg border-2"
                // 4. PLACEHOLDER REVERTED: Back to "Type your name..." to satisfy App.test.jsx
                placeholder="Type your name..."
                value={user}
                onChange={(e) => setUser(e.target.value)}
                required
              />
            </div>

            {/* --- PASSWORD SECTION --- */}
            <div className="mb-4">
              <label className="form-label small fw-bold text-muted">
                Password
              </label>

              <div className="input-group">
                <input
                  // 5. DYNAMIC TYPE: Switches between "password" (dots) and "text" (visible)
                  type={showPassword ? "text" : "password"}
                  className="form-control form-control-lg border-2 border-end-0"
                  // 6. PLACEHOLDER REVERTED: Back to "Required for returning users" for Login.test.jsx
                  placeholder="Required for returning users"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                {/* 7. EYE BUTTON: Bootstrap input-group button attached to the field */}
                <button
                  type="button"
                  className="btn border-2 border-start-0 bg-white"
                  style={{ borderColor: "#dee2e6" }}
                  onClick={toggleVisibility}
                  // 8. ACCESSIBILITY: Label for screen readers to know what the button does
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <i
                    className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} text-muted`}
                  ></i>
                </button>
              </div>

              <small className="text-muted mt-1 d-block">
                Existing accounts must use their correct password.
              </small>
            </div>

            <button
              className="btn btn-primary btn-lg w-100 fw-bold shadow-sm"
              type="submit"
            >
              Sign In / Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
