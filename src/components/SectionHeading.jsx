export default function SectionHeading({ id, eyebrow, title, children, aside }) {
  return (
    <header className="section-head">
      <div>
        {eyebrow && <p className="section-head__eyebrow reveal">{eyebrow}</p>}
        <h2 id={id} className="section-head__title reveal" style={{ '--d': '60ms' }}>
          {title}
        </h2>
        {children && (
          <p className="section-head__sub reveal" style={{ '--d': '120ms' }}>
            {children}
          </p>
        )}
      </div>
      {aside}
    </header>
  );
}
