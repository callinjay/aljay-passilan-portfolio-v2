import { Clapperboard, GraduationCap, Target } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { about, profile } from '../data/content.js';
import { portrait } from '../data/assets.js';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <SectionHeading id="about-title" eyebrow="About me" title="The person behind the work" />

      <div className="about">
        <figure className="about__portrait reveal">
          <div className="about__frame">
            {portrait ? (
              <img src={portrait} alt={`Portrait of ${profile.name}`} loading="lazy" width="900" height="1200" />
            ) : (
              <span className="hero__initials">{profile.monogram}</span>
            )}
          </div>
          <figcaption>
            <strong>{profile.name}</strong>
            <span>{profile.roles.join(' · ')}</span>
          </figcaption>
        </figure>

        <div className="about__body">
          <p className="about__lede reveal">{about.paragraphs[0]}</p>
          {about.paragraphs.slice(1).map((p, i) => (
            <p key={i} className="about__p reveal">
              {p}
            </p>
          ))}

          <div className="about__blocks">
            <div className="info reveal">
              <span className="info__icon info__icon--red">
                <Clapperboard size={18} aria-hidden="true" />
              </span>
              <div>
                <h3>Bodycam YouTube specialization</h3>
                <p>{about.specialization}</p>
              </div>
            </div>
            <div className="info reveal">
              <span className="info__icon">
                <GraduationCap size={18} aria-hidden="true" />
              </span>
              <div>
                <h3>Education</h3>
                <p>
                  {about.education.degree}
                  <br />
                  {about.education.school} · {about.education.status}
                </p>
              </div>
            </div>
            <div className="info reveal">
              <span className="info__icon">
                <Target size={18} aria-hidden="true" />
              </span>
              <div>
                <h3>Professional goal</h3>
                <p>{about.goal}</p>
              </div>
            </div>
          </div>

          <h3 className="about__subhead reveal">Core skills</h3>
          <ul className="skills reveal" aria-label="Core skills">
            {about.skills.map((s) => (
              <li key={s} className="chip chip--static">
                {s}
              </li>
            ))}
          </ul>

          <dl className="spec reveal">
            {about.spec.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
