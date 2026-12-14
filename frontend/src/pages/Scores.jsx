import Sidebar from "../components/Sidebar";

function Scores() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">

        <div className="topbar">
          <div>
            <h1>Scores</h1>
            <p>Track game scores</p>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>📊 Score History</h2>
          <p>No scores available.</p>
        </div>

      </main>
    </div>
  );
}

export default Scores;