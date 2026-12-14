export default function GameCard({ game }) {

  const isMobile = game.platform &&
    ['Mobile', 'Android', 'iOS', 'Cross-Platform'].some(p =>
      game.platform.includes(p)
    );

  return (
    <div className="game-card">

      <img
        src={
          game.image_url ||
          "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=220&fit=crop"
        }
        alt={game.title}
      />

      {game.platform && (
        <span className={`platform-badge ${isMobile ? 'platform-badge--mobile' : ''}`}>
          {game.platform === 'PC' && '💻'}
          {game.platform === 'Web' && '🌐'}
          {game.platform === 'Console' && '🎮'}
          {(game.platform === 'Mobile' || game.platform === 'Android') && '🤖'}
          {game.platform === 'iOS' && '🍎'}
          {game.platform === 'Cross-Platform' && '🔀'}
          {' '}{game.platform}
        </span>
      )}

      <div className="game-info">

        <h3>{game.title}</h3>
        <p>{game.genre || "—"}</p>

        <div className="game-bottom">
          <span>⭐ {game.rating || "N/A"}</span>
        </div>

        <div className="game-actions">

          {/* PC / Web link */}
          {game.game_url && (
            <a
              href={game.game_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-download"
            >
              ⬇ Download
            </a>
          )}

          {/* Android Play Store */}
          {game.android_url && (
            <a
              href={game.android_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-download btn-android"
            >
              🤖 Play Store
            </a>
          )}

          {/* iOS App Store */}
          {game.ios_url && (
            <a
              href={game.ios_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-download btn-ios"
            >
              🍎 App Store
            </a>
          )}

          {/* Nothing available */}
          {!game.game_url && !game.android_url && !game.ios_url && (
            <span className="btn-download btn-download--disabled">
              Not available
            </span>
          )}

        </div>

      </div>

    </div>
  );
}
