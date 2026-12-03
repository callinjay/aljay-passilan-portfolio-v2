# Aljay Josh A. Passilan — Portfolio

A personal portfolio for a Virtual Assistant, YouTube Channel Manager and Thumbnail Designer, built with React and Vite. The dark design takes inspiration from YouTube, with a collapsible sidebar and a thumbnail-first gallery of Bodycam work.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install       # install dependencies (first time only)
npm run dev       # start the dev server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build → http://localhost:4173
```

## Project structure

```
src/
  components/       Topbar, Sidebar, Hero, About, Services, Portfolio,
                    ThumbnailGallery, ImageLightbox, Tools, ToolIcon, Icon,
                    WhyWorkWithMe, Contact, Footer, SectionHeading
  data/
    content.js      ← ALL text: bio, services, tools, strengths, contact details
    assets.js       auto-loads images from the folders below
  assets/
    profile/        ← your portrait goes here
    thumbnails/     ← Bodycam thumbnails (shown in filename order)
    projects/
      channel-management/   ← optional samples
      video-editing/        ← optional samples
      va-admin/             ← optional samples
  styles/global.css design tokens (colors, fonts) at the top
  hooks.js          scroll reveal, active-section tracking
  App.jsx, main.jsx
public/favicon.svg
```

## Updating images

Images are picked up automatically, so you never need to change any code.

- **Profile portrait:** `src/assets/profile/` must hold **one** image. The current `portrait.webp` is your photo with the white background removed, so it blends into the dark hero. Your untouched original is in `assets-source/portrait-original.png`. For best results, use a replacement with a transparent background (PNG or WebP). The same file is used in the hero, the About section, the top-bar avatar and the small avatars on gallery cards.
- **Thumbnails:** add files to `src/assets/thumbnails/` or remove them. They're sorted by filename, so `bodycam-thumbnail-21.webp` comes after `-20`. Use 16:9 images, ideally 1280×720.
- **Other work:** put images in `src/assets/projects/<category>/`. A category that has files shows a gallery. A category with no files shows an honest "No public samples yet" message.

Restart `npm run dev` if new files don't show up right away.

## Updating text

Edit `src/data/content.js`. To show social links, add entries to `profile.socials`:

```js
socials: [{ label: 'LinkedIn', href: 'https://linkedin.com/in/your-handle' }],
```

## Contact form

The site has no backend. The form opens the visitor's email app with the message already filled in, addressed to aljaypassilan@gmail.com, and the page says this clearly. If you'd rather receive messages directly, sign up for a form service such as Formspree or Web3Forms and change `onSubmit` in `src/components/Contact.jsx` to POST to it.

## Deploying

The build uses relative paths, so `dist/` works on any static host.

- **Netlify:** drag the `dist/` folder onto app.netlify.com/drop, or connect the repo and use build command `npm run build` with publish directory `dist`.
- **Vercel:** import the repo. Vite is detected automatically.
- **GitHub Pages:** run `npm run build`, then publish `dist/` (for example with the `gh-pages` package: `npx gh-pages -d dist`).

## Notes

- On screens 1100px and wider, the ☰ button switches the sidebar between full and icon-only, and the browser remembers the choice. On smaller screens, ☰ opens a slide-in menu.
- Tool icons: YouTube Studio, Trello, Google, Zoom, Claude and Gemini use their official marks from `simple-icons`. Tools without a mark in that library use a neutral icon. Change these in `src/components/ToolIcon.jsx`.
- Animations are turned off for visitors whose system is set to reduce motion.
- The Inter font is self-hosted through `@fontsource`, so the site makes no external font requests.
