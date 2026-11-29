import Icon from "./Icon";

function Navbar({ page, setPage, user, onLogout, onLoadSample, onClearData }) {
  const pages = [
    { key: "dashboard", label: "Dashboard" },
    { key: "board", label: "Board" },
    { key: "sprint", label: "Sprint" },
    { key: "analytics", label: "Analytics" },
    { key: "risk", label: "Risk" },
  ];
  const initial = user && user.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <header className="navbar">
      <div className="navbar-top">
        <div className="brand" onClick={() => setPage("dashboard")}>
          <span className="brand-mark">AS</span>
          <span className="brand-name">Agile Sprint Suite</span>
        </div>
        <div className="nav-actions">
          <button className="btn btn-ghost btn-small" onClick={onLoadSample}>Load Sample Data</button>
          <button className="btn btn-ghost btn-small" onClick={onClearData}>Clear Data</button>
          <div className="user-chip" title={user ? user.email : ""}>
            <span className="avatar">{initial}</span>
            <span className="user-name">{user ? user.name : ""}</span>
          </div>
          <button className="btn btn-secondary btn-small btn-icon" onClick={onLogout}>
            <Icon name="logout" size={16} />
            <span>Logout</span>
          </button>
        </div>
      </div>
      <nav className="nav-links">
        {pages.map((p) => (
          <button
            key={p.key}
            className={page === p.key ? "nav-btn active" : "nav-btn"}
            onClick={() => setPage(p.key)}
          >
            {p.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
