import { siClaude, siGoogle, siGooglegemini, siTrello, siYoutubestudio, siZoom } from 'simple-icons';
import Icon from './Icon.jsx';

// Official brand marks (via simple-icons) where they exist; a neutral icon otherwise.
const brands = {
  youtubestudio: siYoutubestudio,
  trello: siTrello,
  google: siGoogle,
  zoom: siZoom,
  claude: siClaude,
  gemini: siGooglegemini,
};

export default function ToolIcon({ tool, size = 22 }) {
  const b = tool.brand && brands[tool.brand];
  if (!b) return <Icon name={tool.fallback} size={size} />;
  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      style={{ '--brand': `#${b.hex}` }}
      className="brand-svg"
    >
      <path d={b.path} />
    </svg>
  );
}
