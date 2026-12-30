// Page wrapper. The published build puts lang/dir on this div rather than on <html>,
// so the same attributes are passed through here.
export default function Shell({ children, ...props }) {
  return (
    <div className="pf-root" {...props}>
      {children}
    </div>
  );
}
