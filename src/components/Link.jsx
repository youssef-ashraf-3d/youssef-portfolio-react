// External link used in the contact block and the live-sites section.
export default function Link({ href, children }) {
  return (
    <a className="pf-link" href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
