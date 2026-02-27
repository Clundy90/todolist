/**
 * 1. PROPS EXPLAINED:
 * - currentUser: String (The logged-in name)
 * - onLogout: Function (Flips isLoggedIn to false)
 * - showHistory: Boolean (Are we looking at 'Done' tasks?)
 * - setShowHistory: Function (Toggles between Active/History)
 * - counts: Object (Contains .active and .history numbers)
 */
export default function Header({
  currentUser,
  onLogout,
  showHistory,
  setShowHistory,
  counts,
}) {
  return (
    <header className="mb-4">
      {/* 'd-flex', 'justify-content-between': Pushes name to left and logout to right */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 m-0">
          Hello, <span className="text-primary">{currentUser}</span>
        </h2>
        {/* 'btn-sm': Small button. 'btn-outline-secondary': Transparent button with gray border */}
        <button className="btn btn-outline-secondary btn-sm" onClick={onLogout}>
          Logout
        </button>
      </div>

      {/* 'nav-pills': Rounded button-style tabs. 'nav-fill': Stretches tabs to fill width */}
      <ul className="nav nav-pills nav-fill bg-white p-1 rounded shadow-sm border">
        <li className="nav-item">
          {/* We use a template literal to toggle the 'active' class based on showHistory */}
          <button
            className={`nav-link ${!showHistory ? "active" : ""}`}
            onClick={() => setShowHistory(false)}
          >
            Active
            {/* 'badge': Small pill-shaped counter. 'ms-2': Margin-start (left) spacing */}
            <span className="badge bg-light text-dark ms-2">
              {counts.active}
            </span>
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${showHistory ? "active" : ""}`}
            onClick={() => setShowHistory(true)}
          >
            History
            <span className="badge bg-light text-dark ms-2">
              {counts.history}
            </span>
          </button>
        </li>
      </ul>
    </header>
  );
}
