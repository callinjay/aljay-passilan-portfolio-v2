import { useMemo, useState } from 'react';
import { Mail } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import ThumbnailGallery from './ThumbnailGallery.jsx';
import ImageLightbox from './ImageLightbox.jsx';
import { adminSamples, channelSamples, editingSamples, thumbnails } from '../data/assets.js';
import { profile } from '../data/content.js';

const categories = [
  { id: 'all', label: 'All Work' },
  {
    id: 'thumbnails',
    label: 'Bodycam Thumbnails',
    items: thumbnails,
  },
  {
    id: 'channel',
    label: 'YouTube Management',
    items: channelSamples,
    empty:
      'Channel management samples (publishing schedules, upload workflows, content calendars) are being prepared for public viewing. I’m happy to walk you through my process on a call.',
  },
  {
    id: 'editing',
    label: 'Video Editing',
    items: editingSamples,
    empty: 'Video editing samples are being prepared. Ask me by email and I can share examples directly.',
  },
  {
    id: 'admin',
    label: 'VA / Administrative Support',
    items: adminSamples,
    empty:
      'Administrative work usually involves private client data, so there is nothing public to show here yet. I can describe how I organize inboxes, calendars, and files on request.',
  },
];

const total = categories.slice(1).reduce((n, c) => n + c.items.length, 0);

export default function Portfolio() {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const visible = useMemo(() => {
    if (filter === 'all') return categories.slice(1).flatMap((c) => c.items);
    return categories.find((c) => c.id === filter).items;
  }, [filter]);
  const current = categories.find((c) => c.id === filter);

  return (
    <section id="portfolio" className="section section--wide" aria-labelledby="portfolio-title">
      <SectionHeading id="portfolio-title" eyebrow="Portfolio" title="Selected work">
        A collection of creative work, content operations, and digital support.
      </SectionHeading>

      <div className="chips reveal" role="tablist" aria-label="Filter work by category">
        {categories.map((c) => {
          const count = c.id === 'all' ? total : c.items.length;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={filter === c.id}
              aria-controls="portfolio-panel"
              className={`chip ${filter === c.id ? 'is-active' : ''}`}
              onClick={() => setFilter(c.id)}
            >
              {c.label}
              {count > 0 && <span className="chip__count">{count}</span>}
            </button>
          );
        })}
      </div>

      <div id="portfolio-panel" role="tabpanel">
        {visible.length > 0 ? (
          <ThumbnailGallery key={filter} items={visible} onOpen={setLightboxIndex} />
        ) : (
          <div className="empty">
            <p className="empty__title">No public samples yet</p>
            <p className="empty__text">{current.empty}</p>
            <a
              className="btn btn--surface"
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio request — ${current.label}`)}`}
            >
              <Mail size={16} /> Request samples
            </a>
          </div>
        )}
      </div>

      {lightboxIndex > -1 && (
        <ImageLightbox
          items={visible}
          index={lightboxIndex}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(-1)}
        />
      )}
    </section>
  );
}
