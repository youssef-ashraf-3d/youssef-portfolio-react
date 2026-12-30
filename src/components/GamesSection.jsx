import games from '../data/games.js';
import gamesShot from '../assets/w_games.png';

// Games: one screenshot of the games section plus the list, each linking into the
// main site.
export default function GamesSection() {
  return (
    <section className="pf-sec" id="games">
      <header className="pf-sec-head">
        <span className="pf-num">07</span>
        <div className="pf-sec-title">
          <h2 className="pf-h2">Games</h2>
          <p className="pf-line">
            Eight games running inside my site, each one playable from its card.
          </p>
        </div>
        <span className="pf-count">{games.length} games</span>
      </header>
      <div className="pf-games">
        <div className="pf-games-shot">
          <img src={gamesShot} alt="Games section inside Youssef site" loading="lazy" />
        </div>
        <div className="pf-game-list">
          {games.map((game) => (
            <a className="pf-game" href={game.href} key={game.name}>
              <span className="pf-game-t">{game.name}</span>
              <span className="pf-game-d">{game.detail}</span>
              <span className="pf-game-go">Play</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
