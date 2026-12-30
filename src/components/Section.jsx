import Card from './Card.jsx';

// A numbered design section: header, piece count, then the grid.
export default function Section({ def }) {
  return (
    <section className="pf-sec" id={def.id}>
      <header className="pf-sec-head">
        <span className="pf-num">{def.n}</span>
        <div className="pf-sec-title">
          <h2 className="pf-h2">{def.title}</h2>
          <p className="pf-line">{def.line}</p>
        </div>
        <span className="pf-count">{def.items.length} pieces</span>
      </header>
      <div className="pf-grid">
        {def.items.map((item, i) => (
          <Card key={`${def.id}-${i}`} item={item} eager={def.id === 'identity'} />
        ))}
      </div>
    </section>
  );
}
