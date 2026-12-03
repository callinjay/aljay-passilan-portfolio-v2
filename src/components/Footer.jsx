import { ArrowUp } from 'lucide-react';
import { profile } from '../data/content.js';
import { scrollToId } from '../hooks.js';

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.roles.join(' · ')}
      </p>
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          scrollToId('home');
        }}
      >
        Back to top <ArrowUp size={15} />
      </a>
    </footer>
  );
}
