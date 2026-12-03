import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function ImageLightbox({ items, index, onChange, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const item = items[index];
  const total = items.length;

  const prev = () => onChange((index - 1 + total) % total);
  const next = () => onChange((index + 1) % total);

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    document.documentElement.classList.add('is-locked');
    return () => {
      document.documentElement.classList.remove('is-locked');
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Tab') {
        // Keep focus inside the dialog
        const f = dialogRef.current.querySelectorAll('button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Preload neighbours for instant navigation
  useEffect(() => {
    [items[(index + 1) % total], items[(index - 1 + total) % total]].forEach((n) => {
      if (n) new Image().src = n.src;
    });
  }, [index, items, total]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, image ${index + 1} of ${total}`}
      ref={dialogRef}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touchX.current = null;
      }}
    >
      <div className="lightbox__bar">
        <p className="lightbox__count">
          <span>{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
          <em>{item.title}</em>
        </p>
        <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close preview">
          <X size={20} />
        </button>
      </div>

      <figure className="lightbox__stage" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img key={item.src} src={item.src} alt={item.alt || item.title} className="lightbox__img" />
      </figure>

      {total > 1 && (
        <>
          <button type="button" className="icon-btn lightbox__nav lightbox__nav--prev" onClick={prev} aria-label="Previous image">
            <ChevronLeft size={24} />
          </button>
          <button type="button" className="icon-btn lightbox__nav lightbox__nav--next" onClick={next} aria-label="Next image">
            <ChevronRight size={24} />
          </button>
        </>
      )}
      <p className="lightbox__hint" aria-hidden="true">
        ← → to browse · Esc to close
      </p>
    </div>
  );
}
