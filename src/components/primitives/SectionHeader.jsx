export default function SectionHeader({ kicker, title, muggle, spell, children }) {
  return (
    <header style={{ marginBottom: 48 }}>
      {kicker && <div className="section-kicker">{kicker}</div>}
      <h2>
        {title}
        {spell && <span className="section-spell"> · {spell}</span>}
      </h2>
      {muggle && <div className="section-eyebrow">{muggle}</div>}
      {children}
    </header>
  );
}
