// The jump list under the cover. Sections 01-04 come from the section data, the
// last three are the video, sites and games blocks.
export default function PageIndex({ sections, videoCount, siteCount, gameCount }) {
  const rows = [
    ...sections.map((s) => ({ id: s.id, n: s.n, title: s.title, count: s.items.length })),
    { id: 'video', n: '05', title: 'Video Editing', count: videoCount },
    { id: 'websites', n: '06', title: 'Live Sites', count: siteCount },
    { id: 'games', n: '07', title: 'Games', count: gameCount },
  ];

  return (
    <nav className="pf-index" aria-label="Page index">
      <p className="pf-index-t">Index</p>
      <ol>
        {rows.map((row) => (
          <li key={row.id}>
            <a href={`#${row.id}`}>
              <span className="pf-index-n">{row.n}</span>
              {row.title}
              <span className="pf-index-c">{row.count}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
