import { useCallback, useEffect, useState } from 'react';
import Topbar from './components/Topbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Portfolio from './components/Portfolio.jsx';
import Tools from './components/Tools.jsx';
import WhyWorkWithMe from './components/WhyWorkWithMe.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { useReveal } from './hooks.js';

const DESKTOP = '(min-width: 1100px)';
const KEY = 'ajp-sidebar-collapsed';

function readCollapsed() {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(DESKTOP).matches);
  const [collapsed, setCollapsed] = useState(readCollapsed); // desktop: full ↔ mini rail
  const [drawerOpen, setDrawerOpen] = useState(false); // tablet/mobile: slide-in drawer

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const onChange = () => {
      setIsDesktop(mq.matches);
      setDrawerOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, collapsed ? '1' : '0');
    } catch {
      /* storage unavailable */
    }
  }, [collapsed]);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', drawerOpen);
    if (!drawerOpen) return;
    const onKey = (e) => e.key === 'Escape' && setDrawerOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const toggleMenu = useCallback(() => {
    if (isDesktop) setCollapsed((c) => !c);
    else setDrawerOpen((o) => !o);
  }, [isDesktop]);

  useReveal(true);

  const mode = isDesktop ? (collapsed ? 'mini' : 'full') : 'drawer';
  const menuExpanded = isDesktop ? !collapsed : drawerOpen;

  return (
    <div className={`app app--${mode}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Topbar onMenu={toggleMenu} menuExpanded={menuExpanded} />
      <Sidebar mode={mode} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <div className="app__main">
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Tools />
          <WhyWorkWithMe />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
