import Sidebar from "../components/Sidebar";

function Players() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">

        <div className="topbar">
          <div>
            <h1>Players</h1>
            <p>View and manage players</p>
          </div>
        </div>

        <div className="dashboard-card">
          <h2>Players</h2>
          <p>Player information will appear here.</p>
        </div>

      </main>
    </div>
  );
}

export default Players;