import SectionHeading from './SectionHeading.jsx';
import Icon from './Icon.jsx';
import { services } from '../data/content.js';

export default function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <SectionHeading id="services-title" eyebrow="Services" title="How I can help your channel">
        From running the upload schedule to designing the thumbnail and keeping your inbox under control.
      </SectionHeading>

      <ul className="services">
        {services.map((s, i) => (
          <li key={s.title} className={`service reveal ${s.featured ? 'service--featured' : ''}`} style={{ '--d': `${(i % 2) * 60}ms` }}>
            <span className="service__icon">
              <Icon name={s.icon} size={20} />
            </span>
            <div>
              <h3 className="service__title">
                {s.title}
                {s.featured && <span className="badge">Specialty</span>}
              </h3>
              <p className="service__text">{s.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
