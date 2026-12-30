// One piece in a design grid: image, title, one-line description.
export default function Card({ item, eager }) {
  return (
    <figure className="pf-card">
      <div className="pf-shot">
        <img src={item.img} alt={item.title} loading={eager ? 'eager' : 'lazy'} />
      </div>
      <figcaption className="pf-cap">
        <span className="pf-t">{item.title}</span>
        <span className="pf-l">{item.line}</span>
      </figcaption>
    </figure>
  );
}
