import SectionHeading from './SectionHeading.jsx';
import ToolIcon from './ToolIcon.jsx';
import { toolGroups } from '../data/content.js';

export default function Tools() {
  return (
    <section id="tools" className="section" aria-labelledby="tools-title">
      <SectionHeading id="tools-title" eyebrow="Tools" title="What I work with">
        The software I use day to day for channel operations, organization, design, and research.
      </SectionHeading>

      <div className="toolgroups">
        {toolGroups.map((g, gi) => (
          <div key={g.label} className="toolgroup reveal" style={{ '--d': `${gi * 60}ms` }}>
            <h3 className="toolgroup__label">{g.label}</h3>
            <ul className="toolgroup__list">
              {g.tools.map((t) => (
                <li key={t.name} className="tool">
                  <span className="tool__icon">
                    <ToolIcon tool={t} />
                  </span>
                  <span className="tool__name">{t.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
