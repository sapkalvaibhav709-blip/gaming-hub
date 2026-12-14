import Sidebar from "../components/Sidebar";

function Leaderboard() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">

        <div className="topbar">
          <div>
            <h1>Leaderboard</h1>
            <p>Top players and rankings</p>
          </div>
        </div>

        <div className="dashboard-card">

          <h2>🏆 Top Players</h2>

          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Score</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>-</td>
                <td>No players</td>
                <td>0</td>
              </tr>
            </tbody>

          </table>

        </div>

      </main>
    </div>
  );
}

export default Leaderboard;