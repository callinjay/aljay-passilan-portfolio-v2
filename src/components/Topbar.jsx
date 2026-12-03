import { Menu, Mail } from 'lucide-react';
import { profile } from '../data/content.js';
import { portrait } from '../data/assets.js';
import { scrollToId } from '../hooks.js';

export function Brand({ onClick }) {
  return (
    <a
      href="#home"
      className="brand"
      aria-label={`${profile.name} — back to top`}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
        scrollToId('home');
      }}
    >
      <span className="brand__mark" aria-hidden="true">
        {profile.monogram}
      </span>
      <span className="brand__text">
        {profile.shortName}
        <sup>PH</sup>
      </span>
    </a>
  );
}

export default function Topbar({ onMenu, menuExpanded }) {
  return (
    <header className="topbar">
      <div className="topbar__left">
        <button
          type="button"
          className="icon-btn icon-btn--round"
          onClick={onMenu}
          aria-label={menuExpanded ? 'Collapse navigation' : 'Expand navigation'}
          aria-expanded={menuExpanded}
          aria-controls="sidebar"
        >
          <Menu size={22} />
        </button>
        <Brand />
      </div>

      <p className="topbar__center" aria-hidden="true">
        <span className="dot-red" /> Bodycam YouTube specialist
      </p>

      <div className="topbar__right">
        <a href={`mailto:${profile.email}`} className="btn btn--red btn--sm">
          <Mail size={16} /> <span className="hide-xs">Contact me</span>
        </a>
        <a
          href="#about"
          className="topbar__avatar"
          aria-label="About me"
          onClick={(e) => {
            e.preventDefault();
            scrollToId('about');
          }}
        >
          {portrait ? <img src={portrait} alt="" /> : <span>{profile.monogram}</span>}
        </a>
      </div>
    </header>
  );
}
