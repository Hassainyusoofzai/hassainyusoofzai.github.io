/* ============================================================
   PORTFOLIO CONTENT  —  edit this file to update the site
   ------------------------------------------------------------
   • To add a PROJECT: copy a { } block, drop your image into
     /assets/projects/ and point `img` to it. `cat` must match
     one of the category ids in PROJECT_CATEGORIES below.
   • To add a SKILL: add a line to the relevant group in SKILLS.
   ============================================================ */

/* Tab filters shown above the project grid (order matters) */
const PROJECT_CATEGORIES = [
  { id: "all",       label: "All Work" },
  { id: "web",       label: "Web / UI·UX" },
  { id: "logo",      label: "Logos" },
  { id: "thumbnail", label: "Thumbnails" },
  { id: "post",      label: "Social Posts" },
  { id: "book",      label: "Book Covers" },
  { id: "apparel",   label: "Apparel" },
];

const PROJECTS = [
  // ---- Web / UI·UX ----
  { title: "SaaS Dashboard UI",     cat: "web",  tags: ["UI/UX", "Web"],        img: "assets/projects/website-1.jpg" },
  { title: "Mobile Landing",        cat: "web",  tags: ["UI/UX", "Mobile"],     img: "assets/projects/website-2.jpg" },
  { title: "Agency Website",        cat: "web",  tags: ["Web", "Design"],       img: "assets/projects/web-3.jpg" },
  { title: "Product Page",          cat: "web",  tags: ["UI/UX", "Web"],        img: "assets/projects/website-4.jpg" },
  { title: "Portfolio Concept",     cat: "web",  tags: ["Web", "Layout"],       img: "assets/projects/website-5.jpg" },

  // ---- Logos / Branding ----
  { title: "Wordmark Identity",     cat: "logo", tags: ["Branding", "Logo"],    img: "assets/projects/logo-1.webp" },
  { title: "Emblem Mark",           cat: "logo", tags: ["Branding", "Logo"],    img: "assets/projects/logo-2.webp" },
  { title: "Monogram Logo",         cat: "logo", tags: ["Branding", "Logo"],    img: "assets/projects/logo-3.webp" },
  { title: "Brand Logotype",        cat: "logo", tags: ["Branding", "Logo"],    img: "assets/projects/logo-4.jpg" },

  // ---- Thumbnails ----
  { title: "YouTube Thumbnail",     cat: "thumbnail", tags: ["Thumbnail", "YT"], img: "assets/projects/thumbnail-1.jpg" },
  { title: "Video Cover Art",       cat: "thumbnail", tags: ["Thumbnail", "YT"], img: "assets/projects/thumbnail-2.jpg" },
  { title: "Channel Thumbnail",     cat: "thumbnail", tags: ["Thumbnail", "YT"], img: "assets/projects/thumbnail-3.jpg" },

  // ---- Social Posts ----
  { title: "Campaign Post",         cat: "post", tags: ["Social", "Post"],       img: "assets/projects/post-design-1.jpg" },
  { title: "Promo Creative",        cat: "post", tags: ["Social", "Post"],       img: "assets/projects/post-design-2.jpg" },
  { title: "Feed Design",           cat: "post", tags: ["Social", "Post"],       img: "assets/projects/post-design-3.webp" },
  { title: "Ad Creative",           cat: "post", tags: ["Social", "Post"],       img: "assets/projects/post-design-4.jpg" },

  // ---- Book Covers ----
  { title: "Book Cover I",          cat: "book", tags: ["Print", "Cover"],       img: "assets/projects/book-design-1.webp" },
  { title: "Book Cover II",         cat: "book", tags: ["Print", "Cover"],       img: "assets/projects/book-design-2.webp" },
  { title: "Book Cover III",        cat: "book", tags: ["Print", "Cover"],       img: "assets/projects/book-design-3.jpg" },

  // ---- Apparel ----
  { title: "T-Shirt Graphic",       cat: "apparel", tags: ["Merch", "Apparel"],  img: "assets/projects/shirt-design-1.webp" },
  { title: "Streetwear Print",      cat: "apparel", tags: ["Merch", "Apparel"],  img: "assets/projects/shirt-design-2.jpg" },
  { title: "Typographic Tee",       cat: "apparel", tags: ["Merch", "Apparel"],  img: "assets/projects/shirt-design-3.jpg" },
  { title: "Graphic Apparel",       cat: "apparel", tags: ["Merch", "Apparel"],  img: "assets/projects/shirt-design-4.jpg" },
];

/* Skills — grouped. Add/remove freely; level is 0–100 for the bar. */
const SKILLS = [
  {
    group: "Design Craft",
    items: [
      { name: "UI / UX Design",        level: 95 },
      { name: "Brand Identity",        level: 92 },
      { name: "Logo Design",           level: 94 },
      { name: "Typography",            level: 90 },
      { name: "Layout & Composition",  level: 93 },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "Figma",                 level: 96 },
      { name: "Adobe Photoshop",       level: 94 },
      { name: "Adobe Illustrator",     level: 91 },
      { name: "Adobe InDesign",        level: 85 },
      { name: "After Effects",         level: 78 },
    ],
  },
  {
    group: "Delivery",
    items: [
      { name: "Design Systems",        level: 88 },
      { name: "Prototyping",           level: 90 },
      { name: "Social Creatives",      level: 93 },
      { name: "Print Production",      level: 86 },
      { name: "Client Collaboration",  level: 95 },
    ],
  },
];

/* Process tracks — one tailored flow per deliverable type */
const PROCESS = [
  {
    id: "logo",
    label: "Logo & Brand",
    icon: "&#9678;",
    steps: [
      { t: "Discovery",   d: "Deep-dive into your story, values and audience to define the brand's core idea." },
      { t: "Exploration", d: "Sketching directions, mood-boards and typographic routes before touching pixels." },
      { t: "Refinement",  d: "Sharpening the chosen mark — proportion, grid, spacing and colour harmony." },
      { t: "Delivery",    d: "Full brand kit: primary/secondary marks, clear-space rules and file formats." },
    ],
  },
  {
    id: "website",
    label: "Website / UI·UX",
    icon: "&#9634;",
    steps: [
      { t: "Research",    d: "User flows, competitor teardown and goals mapped into a clear structure." },
      { t: "Wireframe",   d: "Low-fi layouts that lock hierarchy, content and interaction before visuals." },
      { t: "UI Design",   d: "High-fidelity screens, a design system and micro-interaction details." },
      { t: "Handoff",     d: "Dev-ready components, specs and prototypes for a smooth build." },
    ],
  },
  {
    id: "thumbnail",
    label: "Thumbnail / Social",
    icon: "&#9651;",
    steps: [
      { t: "Brief",       d: "Understand the video hook, channel style and the click you want to earn." },
      { t: "Concept",     d: "Framing, focal subject and bold text angle that reads at a glance." },
      { t: "Design",      d: "High-contrast composition tuned for small sizes and scroll-stopping impact." },
      { t: "Variants",    d: "A/B options and resized exports for every platform you post on." },
    ],
  },
];

/* Testimonials */
const TESTIMONIALS = [
  { quote: "Hassan turned a vague idea into a brand that finally feels like us. Every detail was considered.", name: "Sarah Malik", role: "Founder, Bloom Studio" },
  { quote: "The cleanest UI work I've commissioned. Pixel-perfect, on time, and a genuine pleasure to work with.", name: "Daniyal Khan", role: "Product Lead, Nexa" },
  { quote: "Our thumbnails' click-through jumped noticeably. He just gets what makes people stop scrolling.", name: "Emily Carter", role: "Creator, 240K subs" },
  { quote: "A rare designer who thinks like a strategist. The logo he built still gets compliments daily.", name: "Omar Farooq", role: "CEO, Vantage" },
];
