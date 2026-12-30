// Opening block: name, role, the one paragraph that says what he does, and the
// piece count / update line.
export default function Cover({ pieceCount }) {
  return (
    <header className="pf-cover">
      <p className="pf-kicker">Portfolio · 2026</p>
      <h1 className="pf-name">Youssef Ashraf</h1>
      <p className="pf-role">Graphic designer · Giza, Egypt</p>
      <p className="pf-lede">
        I design brand identities, campaigns and print for clubs, schools and companies, and build
        the websites, games and video that go with them.
      </p>
      <p className="pf-meta">
        {pieceCount} pieces · Updated 24 December 2026
      </p>
    </header>
  );
}
