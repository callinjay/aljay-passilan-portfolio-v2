import { ArrowRight, GraduationCap, Images, MapPin } from 'lucide-react';
import { profile } from '../data/content.js';
import { portrait, thumbnails } from '../data/assets.js';
import { scrollToId } from '../hooks.js';

export default function Hero() {
  const feature = thumbnails[1] || thumbnails[0];
  const link = (id) => (e) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__panel">
        <div className="hero__copy">
          <p className="chip chip--static reveal">
            <span className="dot-red" /> Specializing in Bodycam YouTube content
          </p>
          <h1 id="hero-title" className="hero__title reveal" style={{ '--d': '60ms' }}>
            Aljay Josh A. Passilan
          </h1>
          <p className="hero__roles reveal" style={{ '--d': '120ms' }}>
            <span className="hero__roles-inner">
              {profile.roles.map((r, i) => (
                <span key={r}>
                  {r}
                  {i < profile.roles.length - 1 && <span className="sr-only"> | </span>}
                </span>
              ))}
            </span>
          </p>
          <p className="hero__intro reveal" style={{ '--d': '180ms' }}>
            {profile.intro}
          </p>
          <div className="hero__actions reveal" style={{ '--d': '240ms' }}>
            <a href="#portfolio" className="btn btn--red btn--lg" onClick={link('portfolio')}>
              View my work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn--surface btn--lg" onClick={link('contact')}>
              Contact me
            </a>
          </div>
          <ul className="hero__meta reveal" style={{ '--d': '300ms' }}>
            <li>
              <Images size={16} aria-hidden="true" /> {thumbnails.length} thumbnail designs
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" /> {profile.location}
            </li>
            <li>
              <GraduationCap size={16} aria-hidden="true" /> BSIT student
            </li>
          </ul>
        </div>

        <div className="hero__visual reveal" style={{ '--d': '120ms' }}>
          <div className="hero__portrait">
            {portrait ? (
              <img src={portrait} alt={`Portrait of ${profile.name}`} width="900" height="1200" fetchPriority="high" />
            ) : (
              <span className="hero__initials">{profile.monogram}</span>
            )}
          </div>
          {feature && (
            <a href="#portfolio" className="hero__mini" onClick={link('portfolio')}>
              <span className="hero__mini-thumb">
                <img src={feature.src} alt="" width="600" height="338" />
              </span>
              <span className="hero__mini-text">
                <strong>Bodycam thumbnails</strong>
                <span>Browse the gallery →</span>
              </span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
