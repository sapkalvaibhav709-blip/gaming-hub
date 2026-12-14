import Sidebar from "../components/Sidebar";

function Dashboard() {
  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <div className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>
              Welcome back, {user.username || "Player"}!
            </p>
          </div>

          <div className="profile-icon">
            👤
          </div>
        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <span>🎮</span>
            <h3>Total Games</h3>
            <strong>0</strong>
          </div>

          <div className="stat-card">
            <span>👥</span>
            <h3>Total Players</h3>
            <strong>0</strong>
          </div>

          <div className="stat-card">
            <span>🏆</span>
            <h3>Leaderboard Rank</h3>
            <strong>-</strong>
          </div>

          <div className="stat-card">
            <span>⭐</span>
            <h3>Total Score</h3>
            <strong>0</strong>
          </div>

        </div>

        <div className="dashboard-grid">

          <div className="dashboard-card">
            <h2>Recent Games</h2>
            <p>No games played yet.</p>
          </div>

          <div className="dashboard-card">
            <h2>Top Players</h2>
            <p>No players available.</p>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;