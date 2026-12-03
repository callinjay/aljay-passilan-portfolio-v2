import SectionHeading from './SectionHeading.jsx';
import { strengths } from '../data/content.js';

export default function WhyWorkWithMe() {
  return (
    <section id="why" className="section" aria-labelledby="why-title">
      <SectionHeading id="why-title" eyebrow="Why work with me" title="What I bring to the table" />
      <ol className="why">
        {strengths.map((s, i) => (
          <li key={s.title} className="why__item reveal" style={{ '--d': `${i * 50}ms` }}>
            <span className="why__num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
