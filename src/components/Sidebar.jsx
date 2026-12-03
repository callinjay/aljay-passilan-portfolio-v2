import { useEffect, useRef } from 'react';
import { Menu } from 'lucide-react';
import Icon from './Icon.jsx';
import { Brand } from './Topbar.jsx';
import { navItems, profile } from '../data/content.js';
import { scrollToId, useActiveSection } from '../hooks.js';

const ids = navItems.map((n) => n.id);

export default function Sidebar({ mode, open, onClose }) {
  const active = useActiveSection(ids);
  const panelRef = useRef(null);
  const isDrawer = mode === 'drawer';

  useEffect(() => {
    if (isDrawer && open) panelRef.current?.querySelector('a, button')?.focus();
  }, [isDrawer, open]);

  const go = (e, id) => {
    e.preventDefault();
    onClose();
    scrollToId(id);
  };

  return (
    <>
      {isDrawer && <div className={`scrim ${open ? 'is-open' : ''}`} onClick={onClose} aria-hidden="true" />}
      <aside
        id="sidebar"
        ref={panelRef}
        className={`sidebar sidebar--${mode} ${open ? 'is-open' : ''}`}
        aria-label="Site navigation"
        inert={isDrawer && !open}
      >
        {isDrawer && (
          <div className="sidebar__head">
            <button type="button" className="icon-btn icon-btn--round" onClick={onClose} aria-label="Close navigation">
              <Menu size={22} />
            </button>
            <Brand onClick={onClose} />
          </div>
        )}

        <nav aria-label="Primary">
          <ul className="sidebar__list">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`side-link ${active === item.id ? 'is-active' : ''}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={(e) => go(e, item.id)}
                  title={mode === 'mini' ? item.label : undefined}
                >
                  <Icon name={item.icon} size={22} />
                  <span className="side-link__label">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {mode !== 'mini' && (
          <div className="sidebar__foot">
            <p className="sidebar__heading">Get in touch</p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.phoneHref}>{profile.phone}</a>
            <p className="sidebar__fine">{profile.location} · Available for remote work</p>
          </div>
        )}
      </aside>
    </>
  );
}
