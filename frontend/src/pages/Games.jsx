import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import GameCard from "../components/GameCard";

function Games() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await api.get("/api/games/");
        setGames(response.data);
      } catch (err) {
        console.error("Failed to load games:", err);
        setError("Unable to load games.");
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">

        <div className="topbar">
          <div>
            <h1>Games</h1>
            <p>Explore available games</p>
          </div>
          <Link to="/add-game" className="btn-primary">
            ➕ Add Game
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>Available Games</h2>

          {loading && (
            <p>Loading games...</p>
          )}

          {error && (
            <p>{error}</p>
          )}

          {!loading && !error && games.length === 0 && (
            <p>No games available.</p>
          )}

          {!loading && !error && games.length > 0 && (
            <div className="games-grid">
              {games.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                />
              ))}
            </div>
          )}

        </div>

      </main>
    </div>
  );
}

export default Games;