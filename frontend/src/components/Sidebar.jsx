import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        🎮 GameHub
      </div>

      <nav className="sidebar-nav">

        <NavLink to="/dashboard">
          🏠 Dashboard
        </NavLink>

        <NavLink to="/games">
          🎮 Games
        </NavLink>

        <NavLink to="/players">
          👥 Players
        </NavLink>

        <NavLink to="/leaderboard">
          🏆 Leaderboard
        </NavLink>

        <NavLink to="/scores">
          📊 Scores
        </NavLink>

        <NavLink to="/profile">
          👤 Profile
        </NavLink>

      </nav>

      <button
        className="logout-button"
        onClick={logout}
      >
        🚪 Logout
      </button>

    </aside>
  );
}

export default Sidebar;