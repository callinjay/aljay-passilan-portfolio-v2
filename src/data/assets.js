// Assets are discovered automatically — drop files into the folders below
// and they appear on the site. No code changes needed.

const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true });
const fileName = (path) => path.split('/').pop();
const prettyTitle = (name) =>
  name
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

function collect(globResult, category) {
  return Object.entries(globResult)
    .sort(([a], [b]) => byName(a, b))
    .map(([path, src], index) => ({
      id: `${category}-${index + 1}`,
      src,
      file: fileName(path),
      title: prettyTitle(fileName(path)),
      category,
    }));
}

// ── Profile portrait ────────────────────────────────────────────
// Put ONE image in src/assets/profile/ (jpg, jpeg, png or webp).
const profileFiles = import.meta.glob('../assets/profile/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});
export const portrait = Object.values(profileFiles)[0] || null;

// ── Bodycam thumbnails ──────────────────────────────────────────
// Files in src/assets/thumbnails/ are shown in filename order.
export const thumbnails = collect(
  import.meta.glob('../assets/thumbnails/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' }),
  'thumbnails'
).map((t, i) => ({
  ...t,
  title: `Bodycam Thumbnail ${String(i + 1).padStart(2, '0')}`,
  alt: `Bodycam YouTube thumbnail design ${i + 1} by Aljay Josh A. Passilan`,
}));

// ── Other work samples (shown only when files exist) ────────────
export const channelSamples = collect(
  import.meta.glob('../assets/projects/channel-management/*.{jpg,jpeg,png,webp,avif}', {
    eager: true,
    import: 'default',
  }),
  'channel'
);
export const editingSamples = collect(
  import.meta.glob('../assets/projects/video-editing/*.{jpg,jpeg,png,webp,avif}', {
    eager: true,
    import: 'default',
  }),
  'editing'
);
export const adminSamples = collect(
  import.meta.glob('../assets/projects/va-admin/*.{jpg,jpeg,png,webp,avif}', {
    eager: true,
    import: 'default',
  }),
  'admin'
);
