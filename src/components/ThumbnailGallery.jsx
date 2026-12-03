import { Maximize2 } from 'lucide-react';
import { portrait } from '../data/assets.js';
import { profile } from '../data/content.js';

const typeLabel = {
  thumbnails: 'Thumbnail design · Bodycam',
  channel: 'YouTube channel management',
  editing: 'Video editing',
  admin: 'VA / administrative support',
};

export default function ThumbnailGallery({ items, onOpen }) {
  return (
    <ul className="gallery">
      {items.map((item, i) => (
        <li key={item.id} className="card" style={{ '--i': Math.min(i, 12) }}>
          <button
            type="button"
            className="card__media"
            onClick={() => onOpen(i)}
            aria-label={`Open ${item.title} in a larger preview`}
          >
            <img
              src={item.src}
              alt={item.alt || item.title}
              width="600"
              height="338"
              loading={i < 8 ? 'eager' : 'lazy'}
              decoding="async"
            />
            <span className="card__badge">16:9</span>
            <span className="card__zoom" aria-hidden="true">
              <Maximize2 size={18} />
            </span>
          </button>
          <div className="card__info">
            <span className="card__avatar" aria-hidden="true">
              {portrait ? <img src={portrait} alt="" loading="lazy" /> : profile.monogram}
            </span>
            <div>
              <h3 className="card__title">{item.title}</h3>
              <p className="card__meta">{profile.shortName}</p>
              <p className="card__meta">{typeLabel[item.category]}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
