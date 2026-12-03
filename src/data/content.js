// All site copy lives here so it can be edited without touching components.
// Keep everything factual — no invented clients, stats, titles or results.

export const profile = {
  name: 'Aljay Josh A. Passilan',
  shortName: 'Aljay Passilan',
  monogram: 'AJ',
  roles: ['Virtual Assistant', 'YouTube Channel Manager', 'Thumbnail Designer'],
  intro:
    'Helping creators manage their channels, organize content workflows, and create engaging YouTube thumbnails.',
  specialization: 'Bodycam YouTube content',
  location: 'Philippines',
  email: 'aljaypassilan@gmail.com',
  phone: '+63 963 766 6412',
  phoneHref: 'tel:+639637666412',
  // Add real URLs here to show social links in the contact section, e.g.
  // { label: 'LinkedIn', href: 'https://linkedin.com/in/your-handle' }
  socials: [],
};

export const about = {
  paragraphs: [
    "I'm a detail-oriented and reliable Virtual Assistant, YouTube Channel Manager, and Thumbnail Designer with hands-on experience managing monetized YouTube channels and supporting content production workflows.",
    'I handle day-to-day YouTube channel operations — video production coordination, uploading, scheduling, thumbnail design, SEO optimization, and content management — and I keep publishing schedules, production tasks, and channel workflows consistent.',
    'I design YouTube thumbnails built to capture attention and support click-through, and I provide administrative support that helps clients stay organized and productive.',
    "As a 3rd-year BSIT student, I'm comfortable with technology, quick to learn new tools, and able to adapt to different workflows. I value accuracy, creativity, clear communication, organization, and meeting deadlines.",
  ],
  goal:
    'To provide dependable, organized, and creative support that saves clients time, keeps operations running smoothly, and helps improve their online presence.',
  education: {
    degree: 'Bachelor of Science in Information Technology',
    school: 'University of Perpetual Help System Cauayan',
    status: '3rd-Year Student',
  },
  specialization:
    'My channel management and thumbnail design work is focused on the Bodycam niche — from designing the thumbnail to keeping the upload schedule consistent.',
  skills: [
    'Channel operations',
    'Uploading & scheduling',
    'YouTube SEO',
    'Thumbnail design',
    'Image manipulation',
    'Typography & hierarchy',
    'Short-form editing',
    'Calendar & inbox management',
    'Data entry',
    'File organization',
    'Trello workflows',
    'Internet research',
  ],
  spec: [
    ['Role', 'Virtual Assistant / YouTube Channel Manager / Thumbnail Designer'],
    ['Specialization', 'Bodycam YouTube Content'],
    ['Work type', 'Freelance / Self-employed'],
    ['Location', 'Philippines'],
  ],
};

// icon = key in components/Icon.jsx
export const services = [
  {
    icon: 'channel',
    title: 'YouTube Channel Management',
    text: 'Day-to-day channel operations, publishing workflow management, and content calendar organization.',
  },
  {
    icon: 'monetized',
    title: 'Monetized YouTube Channel Operations',
    text: 'Hands-on support for monetized channels — keeping uploads, metadata, and schedules consistent.',
  },
  {
    icon: 'upload',
    title: 'Video Uploading and Scheduling',
    text: 'Uploading, scheduling, and organizing videos so the channel publishes on time, every time.',
  },
  {
    icon: 'seo',
    title: 'YouTube SEO',
    text: 'SEO-friendly titles, descriptions, tags, and keyword optimization for each upload.',
  },
  {
    icon: 'thumbnail',
    title: 'Bodycam Thumbnail Design',
    text: 'Attention-grabbing compositions, image manipulation, clear typography, and consistent channel branding.',
    featured: true,
  },
  {
    icon: 'editing',
    title: 'Video Editing',
    text: 'Short-form edits with captions, overlays, transitions, audio adjustments, basic color correction, and optimized exports.',
  },
  {
    icon: 'va',
    title: 'Virtual Assistant Services',
    text: 'Calendar and inbox management, appointment scheduling, data entry, file organization, and internet research.',
  },
  {
    icon: 'trello',
    title: 'Trello Organization and Task Tracking',
    text: 'Organized boards, task tracking, content scheduling, production workflows, and deadline monitoring.',
  },
];

// brand = key of a simple-icons logo (see components/ToolIcon.jsx); fallback = lucide icon key
export const toolGroups = [
  {
    label: 'YouTube',
    tools: [
      { name: 'YouTube Studio', brand: 'youtubestudio' },
      { name: 'VidRush', fallback: 'rocket' },
    ],
  },
  {
    label: 'Productivity',
    tools: [
      { name: 'Trello', brand: 'trello' },
      { name: 'Google Workspace', brand: 'google' },
      { name: 'Microsoft Outlook', fallback: 'mail' },
      { name: 'Zoom', brand: 'zoom' },
    ],
  },
  {
    label: 'Creative',
    tools: [
      { name: 'Canva', fallback: 'palette' },
      { name: 'CapCut PC Pro', fallback: 'scissors' },
    ],
  },
  {
    label: 'AI',
    tools: [
      { name: 'ChatGPT', fallback: 'message' },
      { name: 'Claude AI', brand: 'claude' },
      { name: 'Gemini AI', brand: 'gemini' },
      { name: 'AI Image-Generation Tools', fallback: 'image' },
    ],
  },
];

export const strengths = [
  { title: 'Organized Workflows', text: 'I keep tasks, schedules, and content production organized.' },
  { title: 'Attention to Detail', text: 'I value accuracy and consistency in every task.' },
  {
    title: 'Creative Thinking',
    text: 'I combine creativity and technical understanding to produce engaging visual content.',
  },
  { title: 'Reliable Communication', text: 'I prioritize clear communication, regular updates, and meeting deadlines.' },
  { title: 'Adaptability', text: 'My IT background helps me learn new tools and adapt to different workflows.' },
];

export const navItems = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About Me', icon: 'user' },
  { id: 'services', label: 'Services', icon: 'services' },
  { id: 'portfolio', label: 'Portfolio', icon: 'portfolio' },
  { id: 'tools', label: 'Tools', icon: 'tools' },
  { id: 'contact', label: 'Contact', icon: 'contact' },
];
