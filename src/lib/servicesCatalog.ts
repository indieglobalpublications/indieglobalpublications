export interface ServiceFeature {
  title: string;
  desc: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  category: 'Book Writing' | 'Editing & Production' | 'Publishing Channels' | 'Marketing & Growth';
  description: string;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  seoParagraphs?: string[];
  features: ServiceFeature[];
}

export function getServiceVisual(service: Pick<ServiceItem, 'slug' | 'category' | 'title' | 'image' | 'imageAlt'>): {
  src: string;
  alt: string;
} {
  if (service.image) {
    return { src: service.image, alt: service.imageAlt || `${service.title} — Indie Global Publications` };
  }
  const s = service.slug.toLowerCase();
  if (s.includes('cover') || s.includes('illustration')) {
    return { src: '/img/igp_cover.png', alt: `${service.title} visual showcase` };
  }
  if (s.includes('format') || s.includes('print') || s.includes('layout')) {
    return { src: '/img/igp_layout.png', alt: `${service.title} layout preview` };
  }
  if (service.category === 'Book Writing') {
    return { src: '/img/igp_hero.png', alt: `${service.title} writing service illustration` };
  }
  if (service.category === 'Editing & Production') {
    return { src: '/img/book_editing_design_illustration.png', alt: `${service.title} editorial illustration` };
  }
  if (service.category === 'Publishing Channels') {
    return { src: '/img/global_distribution_illustration.png', alt: `${service.title} global distribution illustration` };
  }
  return { src: '/img/author_reviews_illustration.png', alt: `${service.title} author marketing illustration` };
}

export const SERVICES_CATALOG: ServiceItem[] = [
  // ── Book Writing ──
  {
    slug: 'fiction-writing',
    title: 'Fiction Writing',
    category: 'Book Writing',
    description: 'Bespoke ghostwriting and narrative development for compelling fiction across mystery, romance, thriller, and literary genres.',
    features: [
      { title: 'Plot & World Architecture', desc: 'Detailed story bibles, chapter outlines, and pacing frameworks before drafting begins.' },
      { title: 'Voice & Character Depth', desc: 'Distinctive dialogue and emotionally resonant character arcs tailored to your vision.' },
      { title: 'Collaborative Milestones', desc: 'Chapter-by-chapter reviews so you stay in full creative control of your manuscript.' },
      { title: '100% Rights Ownership', desc: 'You retain complete copyright, royalties, and publishing control over the finished book.' },
    ],
  },
  {
    slug: 'novel-writing',
    title: 'Novel Writing',
    category: 'Book Writing',
    description: 'End-to-end full-length novel creation from initial premise and outline to a polished, publication-ready manuscript.',
    features: [
      { title: 'Full-Length Drafting', desc: 'Structured 50,000–100,000+ word manuscripts crafted by seasoned novelists.' },
      { title: 'Scene-by-Scene Pacing', desc: 'Balanced tension, subplot weaving, and satisfying narrative payoffs.' },
      { title: 'Editorial Polish Included', desc: 'Developmental and line editing integrated into the drafting workflow.' },
      { title: 'Series Planning', desc: 'Optional multi-book arc planning for trilogies and ongoing franchises.' },
    ],
  },
  {
    slug: 'fantasy-stories',
    title: 'Fantasy Stories',
    category: 'Book Writing',
    description: 'Immersive world-building, magic systems, and epic storytelling crafted for high fantasy, urban fantasy, and sci-fi readers.',
    features: [
      { title: 'Lore & Magic Systems', desc: 'Cohesive rules, histories, and cultures that make your fictional world feel alive.' },
      { title: 'Epic Character Ensembles', desc: 'Multi-POV storytelling with clear voice differentiation and stakes.' },
      { title: 'Map & Glossary Prep', desc: 'Optional front-matter appendices, timelines, and terminology guides.' },
      { title: 'Genre-Savvy Execution', desc: 'Crafted to satisfy modern fantasy reader expectations and tropes.' },
    ],
  },
  {
    slug: 'childrens-books',
    title: "Children's Books",
    category: 'Book Writing',
    description: 'Engaging, age-appropriate storytelling for picture books, early readers, and middle-grade titles ready for illustration.',
    features: [
      { title: 'Age-Targeted Vocabulary', desc: 'Rhythm, rhyme, and reading-level calibration for ages 2–12.' },
      { title: 'Illustration Storyboarding', desc: 'Page-turn pacing and art notes designed for seamless illustrator pairing.' },
      { title: 'Educational & Moral Themes', desc: 'Heartwarming narratives that resonate with both children and parents.' },
      { title: 'Print & Digital Ready', desc: 'Formatted for fixed-layout eBooks and vibrant full-color print.' },
    ],
  },
  {
    slug: 'comics-graphic-novels',
    title: 'Comics & Graphic Novels',
    category: 'Book Writing',
    description: 'Scriptwriting, panel pacing, and visual storytelling for comic series, manga-inspired works, and graphic novels.',
    features: [
      { title: 'Panel-by-Panel Scripting', desc: 'Clear visual direction, dialogue balloons, and page-turn reveals.' },
      { title: 'Character & World Sheets', desc: 'Consistent visual and narrative references for artists and colorists.' },
      { title: 'Lettering & Flow', desc: 'Dialogue pacing optimized for readability across print and digital panels.' },
      { title: 'Issue or Omnibus Format', desc: 'Flexible structuring for single issues, trade paperbacks, or webcomics.' },
    ],
  },
  {
    slug: 'non-fiction-writing',
    title: 'Non-Fiction Writing',
    category: 'Book Writing',
    description: 'Research-backed, authoritative non-fiction ghostwriting that turns your expertise into a clear, impactful book.',
    features: [
      { title: 'Expert Interviews', desc: 'Structured recorded interviews that capture your authentic voice and insights.' },
      { title: 'Research & Fact-Checking', desc: 'Thorough sourcing, citations, and accurate data presentation.' },
      { title: 'Reader-First Structure', desc: 'Actionable frameworks, case studies, and clear chapter takeaways.' },
      { title: 'Market Positioning', desc: 'Crafted to establish authority and speak directly to your target audience.' },
    ],
  },
  {
    slug: 'business-corporate-books',
    title: 'Business & Corporate Books',
    category: 'Book Writing',
    description: 'Executive thought-leadership books that elevate your brand, attract speaking engagements, and generate inbound leads.',
    features: [
      { title: 'Executive Voice Capture', desc: 'Minimal time commitment through focused 60-minute interview sessions.' },
      { title: 'Proprietary Frameworks', desc: 'Turn your company methodology into memorable models and playbooks.' },
      { title: 'B2B Credibility', desc: 'Polished prose suited for founders, consultants, and industry leaders.' },
      { title: 'Bulk & Launch Strategy', desc: 'Ready for corporate gifting, keynote events, and retail distribution.' },
    ],
  },
  {
    slug: 'ebook-production',
    title: 'Ebook Production',
    category: 'Book Writing',
    description: 'Fast-turnaround digital-first book writing and production tailored for Kindle, Apple Books, and lead-generation funnels.',
    features: [
      { title: 'Digital-First Pacing', desc: 'Concise, high-value chapters structured for screen reading.' },
      { title: 'EPUB & KPF Conversion', desc: 'Clean, validated reflowable and fixed-layout digital files.' },
      { title: 'Interactive Navigation', desc: 'Linked tables of contents, footnotes, and call-to-action links.' },
      { title: 'Storefront Compliance', desc: 'Tested across Kindle, Apple Books, Kobo, and Google Play.' },
    ],
  },
  {
    slug: 'autobiographies-biographies',
    title: 'Autobiographies & Biographies',
    category: 'Book Writing',
    description: 'Sensitive, compelling life-story writing that preserves personal legacies, family histories, and remarkable journeys.',
    features: [
      { title: 'In-Depth Life Interviews', desc: 'Empathetic, chronological conversations to uncover key memories.' },
      { title: 'Archival Integration', desc: 'Incorporating letters, journals, timelines, and historical context.' },
      { title: 'Authentic Tone', desc: 'Preserving your natural cadence, humor, and personal reflections.' },
      { title: 'Heirloom Quality', desc: 'Designed for both private family editions and public retail release.' },
    ],
  },
  {
    slug: 'memoirs-development',
    title: 'Memoirs Development',
    category: 'Book Writing',
    description: 'Thematic memoir crafting that transforms lived experiences into a gripping, emotionally resonant narrative arc.',
    features: [
      { title: 'Thematic Focus', desc: 'Shaping life events around a central transformative theme or message.' },
      { title: 'Scene-Driven Storytelling', desc: 'Showing pivotal moments with vivid sensory detail and reflection.' },
      { title: 'Sensitive Handling', desc: 'Respectful, confidential collaboration on deeply personal stories.' },
      { title: 'Publication Ready', desc: 'Complete editorial refinement ready for traditional or indie release.' },
    ],
  },

  // ── Editing & Production ──
  {
    slug: 'master-book-editing',
    title: 'Master Book Editing',
    category: 'Editing & Production',
    description: 'Our comprehensive multi-pass editorial package combining structural feedback, line refinement, copyediting, and proofreading.',
    features: [
      { title: 'Multi-Stage Review', desc: 'Sequential passes by specialized editors for maximum manuscript quality.' },
      { title: 'Style Sheet Creation', desc: 'Custom consistency guide for spelling, terminology, and formatting.' },
      { title: 'Track-Changes Transparency', desc: 'Every edit and margin note delivered cleanly in Microsoft Word.' },
      { title: 'Editorial Consultation', desc: 'One-on-one walkthrough of recommendations with your senior editor.' },
    ],
  },
  {
    slug: 'developmental-editing',
    title: 'Developmental Editing',
    category: 'Editing & Production',
    description: 'Big-picture manuscript analysis focused on story structure, pacing, character arcs, and thematic clarity.',
    features: [
      { title: 'Editorial Letter', desc: 'Comprehensive multi-page critique covering strengths and structural fixes.' },
      { title: 'Pacing & Plot Audit', desc: 'Identifying saggy middles, plot holes, and missed emotional beats.' },
      { title: 'Character & Voice Check', desc: 'Ensuring consistent motivations and compelling character growth.' },
      { title: 'Revision Roadmap', desc: 'Prioritized action plan to guide your next draft with confidence.' },
    ],
  },
  {
    slug: 'line-editing-options',
    title: 'Line Editing Options',
    category: 'Editing & Production',
    description: 'Sentence-level craft editing to sharpen prose, enhance rhythm, eliminate repetition, and amplify your authorial voice.',
    features: [
      { title: 'Prose & Flow Polish', desc: 'Smoothing awkward phrasing while preserving your unique tone.' },
      { title: 'Word Choice Precision', desc: 'Replacing weak verbs and clichés with vivid, impactful language.' },
      { title: 'Dialogue Naturalism', desc: 'Making conversations sound authentic, distinct, and purposeful.' },
      { title: 'Clarity & Conciseness', desc: 'Tightening paragraphs so every sentence earns its place.' },
    ],
  },
  {
    slug: 'meticulous-proofreading',
    title: 'Meticulous Proofreading',
    category: 'Editing & Production',
    description: 'The final quality-control pass catching typos, punctuation slips, formatting inconsistencies, and layout errors before print.',
    features: [
      { title: 'Grammar & Spelling', desc: 'Zero-tolerance sweep for typos, homophones, and punctuation errors.' },
      { title: 'Typeset Verification', desc: 'Checking widows, orphans, page numbers, headers, and spacing.' },
      { title: 'Chicago Manual Alignment', desc: 'Adherence to industry-standard publishing style guidelines.' },
      { title: 'Pre-Press Sign-Off', desc: 'Final confidence check before uploading to print and digital retailers.' },
    ],
  },
  {
    slug: 'interior-layout-formatting',
    title: 'Interior Layout Formatting',
    category: 'Editing & Production',
    description: 'Bespoke print typesetting and clean eBook formatting engineered for effortless readability across every trim size and device.',
    features: [
      { title: 'Custom Typography', desc: 'Balanced serif/sans pairings, drop caps, and ornamental scene breaks.' },
      { title: 'Print-Ready PDFs', desc: 'Exact bleed, margin, and gutter specs for KDP, IngramSpark, and offset.' },
      { title: 'Reflowable EPUB', desc: 'Responsive digital formatting tested on Kindle, Apple Books, and Kobo.' },
      { title: 'Tables, Images & Notes', desc: 'Clean placement of figures, callouts, footnotes, and indices.' },
    ],
  },
  {
    slug: 'book-cover-design',
    title: 'Book Cover Design',
    category: 'Editing & Production',
    description: 'Market-tested, bespoke book covers crafted to stop readers mid-scroll as a thumbnail and shine on physical bookshelves.',
    features: [
      { title: 'Genre-Specific Art Direction', desc: 'Designs tailored to bestseller conventions in your exact category.' },
      { title: 'Full Wrap-Around Print', desc: 'Front cover, custom spine width calculation, and back cover layout.' },
      { title: '3D Marketing Mockups', desc: 'High-resolution promotional renders for social media and launch pages.' },
      { title: 'Multiple Concept Rounds', desc: 'Collaborative revisions until your cover feels iconic.' },
    ],
  },
  {
    slug: 'custom-illustrations',
    title: 'Custom Illustrations',
    category: 'Editing & Production',
    description: 'Original hand-drawn and digital illustrations for children’s books, fantasy maps, chapter headers, and graphic narratives.',
    features: [
      { title: 'Character Design', desc: 'Memorable, expressive characters consistent across every page.' },
      { title: 'Full-Bleed Spreads', desc: 'Richly detailed 300+ DPI artwork ready for high-quality printing.' },
      { title: 'Style Flexibility', desc: 'Watercolor, ink, vector, painterly, or stylized digital illustration.' },
      { title: 'Commercial Rights', desc: 'Full print and merchandising rights transferred to you.' },
    ],
  },
  {
    slug: 'premium-book-printing',
    title: 'Premium Book Printing',
    category: 'Editing & Production',
    description: 'Print-on-demand and short-run offset printing coordination for paperbacks, case-laminate hardcovers, and dust-jacket editions.',
    features: [
      { title: 'Paper & Binding Options', desc: 'Cream or white archival stock, matte/gloss lamination, and foil stamping.' },
      { title: 'Proof Copy Review', desc: 'Physical and digital pre-press checks before bulk or retail runs.' },
      { title: 'Global Print Hubs', desc: 'Local printing in the US, UK, EU, and Australia to cut shipping costs.' },
      { title: 'Author Bulk Orders', desc: 'Wholesale-priced copies delivered directly for events and signings.' },
    ],
  },
  {
    slug: 'audiobook-production',
    title: 'Audiobook Production',
    category: 'Editing & Production',
    description: 'Studio-quality audiobook narration, mastering, and ACX/Findaway formatting so readers can experience your book anywhere.',
    features: [
      { title: 'Voice Actor Casting', desc: 'Auditions from professional narrators matched to your book’s tone.' },
      { title: 'Studio Mastering', desc: 'Noise-free, retail-compliant audio mastering (-23dB to -18dB RMS).' },
      { title: 'Chapter-by-Chapter QA', desc: 'Word-for-word proofing against your manuscript to catch misreads.' },
      { title: 'Audible & Retail Ready', desc: 'Formatted for Audible, Apple Books, Spotify, and library networks.' },
    ],
  },

  // ── Publishing Channels ──
  {
    slug: 'self-publishing-management',
    title: 'Self-Publishing Management',
    category: 'Publishing Channels',
    description: 'White-glove end-to-end publishing management while you keep 100% of your rights, creative control, and net royalties.',
    features: [
      { title: 'Dedicated Project Lead', desc: 'One point of contact coordinating editing, design, and distribution.' },
      { title: 'Account & Tax Setup', desc: 'Guided setup of your own publisher accounts so royalties go straight to you.' },
      { title: 'ISBN & Imprint Setup', desc: 'Clean registration under your personal or custom publishing imprint.' },
      { title: 'Launch Timeline Control', desc: 'Coordinated pre-order, ARC, and release-day scheduling.' },
    ],
  },
  {
    slug: 'global-publications-layout',
    title: 'Global Publications Layout',
    category: 'Publishing Channels',
    description: 'International multi-format publishing compliance ensuring seamless availability across 40,000+ retailers in 150+ countries.',
    features: [
      { title: 'Multi-Territory Reach', desc: 'Distribution across North America, UK, Europe, Asia-Pacific, and beyond.' },
      { title: 'Library & Academic Channels', desc: 'Availability for OverDrive, Baker & Taylor, and institutional buyers.' },
      { title: 'Currency & Pricing Strategy', desc: 'Localized retail pricing calibrated for international markets.' },
      { title: 'Unified Metadata Sync', desc: 'Consistent BISAC codes, blurbs, and keywords across every storefront.' },
    ],
  },
  {
    slug: 'amazon-kdp-setup',
    title: 'Amazon KDP Setup',
    category: 'Publishing Channels',
    description: 'Complete Amazon Kindle Direct Publishing setup, category optimization, A+ Content, and Author Central configuration.',
    features: [
      { title: 'Kindle, Paperback & Hardcover', desc: 'Seamless linking of all three book formats on one Amazon product page.' },
      { title: 'Category & Keyword Research', desc: 'Data-driven BISAC and 7-keyword placement for higher organic rank.' },
      { title: 'Author Central & A+ Content', desc: 'Rich visual banners and editorial reviews to boost page conversion.' },
      { title: 'Pre-Order & KDP Select Advice', desc: 'Strategic guidance on exclusivity vs. wide distribution.' },
    ],
  },
  {
    slug: 'ingramspark-distribution',
    title: 'IngramSpark Distribution',
    category: 'Publishing Channels',
    description: 'Wholesale print and digital distribution through IngramSpark to reach brick-and-mortar bookstores, libraries, and chains.',
    features: [
      { title: 'Bookstore Wholesale Setup', desc: 'Optimal 40%–55% trade discount and returnability configuration.' },
      { title: 'Strict Pre-Press Compliance', desc: 'Zero-rejection cover and interior file formatting for Ingram specs.' },
      { title: 'Global Print-on-Demand', desc: 'Automatic fulfillment across US, UK, EU, and Australian presses.' },
      { title: 'Indie Bookstore Discoverability', desc: 'Listed in the core catalog used by Barnes & Noble and indie shops.' },
    ],
  },
  {
    slug: 'apple-books-store',
    title: 'Apple Books Store',
    category: 'Publishing Channels',
    description: 'Direct publishing and merchandising optimization for Apple Books across iPhone, iPad, and Mac readers worldwide.',
    features: [
      { title: 'EPUB3 Validation', desc: 'Clean Apple Books formatting with interactive typography support.' },
      { title: 'Pre-Order Campaigns', desc: 'Early Apple Books listing to build launch-day chart momentum.' },
      { title: 'Global Pricing Tiers', desc: 'Automated currency conversion across 50+ Apple Books territories.' },
      { title: '70% Royalty Retention', desc: 'Direct-to-author payout setup without unnecessary middleman fees.' },
    ],
  },
  {
    slug: 'barnes-noble-press',
    title: 'Barnes & Noble Press',
    category: 'Publishing Channels',
    description: 'Dedicated setup for NOOK eBooks and Barnes & Noble Press print editions to capture loyal US retail readers.',
    features: [
      { title: 'NOOK & Print Sync', desc: 'Unified digital and print product listings on BN.com.' },
      { title: 'Editorial & Promo Eligibility', desc: 'Metadata formatted for Barnes & Noble merchandising opportunities.' },
      { title: 'Custom Trim & Paper Specs', desc: 'Full compliance with B&N Press cover and interior templates.' },
      { title: 'Direct Sales Tracking', desc: 'Transparent dashboard access for real-time sales reporting.' },
    ],
  },
  {
    slug: 'google-play-books',
    title: 'Google Play Books',
    category: 'Publishing Channels',
    description: 'Publishing and search-visibility setup on Google Play Books, reaching Android and Google Search book buyers globally.',
    features: [
      { title: 'Google Search Indexing', desc: 'Previewable book pages indexed directly in Google Search results.' },
      { title: '75+ Country Availability', desc: 'Expanded reach into emerging international digital reading markets.' },
      { title: 'PDF & EPUB Support', desc: 'Clean conversion for both narrative text and illustrated titles.' },
      { title: 'Promo Code & Pricing Tools', desc: 'Flexible discounting and bundle pricing support.' },
    ],
  },
  {
    slug: 'copyright-cataloging',
    title: 'Copyright Cataloging',
    category: 'Publishing Channels',
    description: 'ISBN assignment, Library of Congress cataloging, barcode generation, and copyright registration guidance to protect your work.',
    features: [
      { title: 'ISBN & Barcode Generation', desc: 'Unique identifiers for each format plus high-res EAN-13 cover barcodes.' },
      { title: 'Copyright Registration', desc: 'Step-by-step US Copyright Office filing preparation and guidance.' },
      { title: 'LCCN & PCIP Blocks', desc: 'Library-standard copyright page blocks for institutional credibility.' },
      { title: 'BISAC Metadata Optimization', desc: 'Accurate subject codes so retailers classify your book properly.' },
    ],
  },

  // ── Marketing & Growth ──
  {
    slug: 'book-launch-marketing',
    title: 'Book Launch Marketing',
    category: 'Marketing & Growth',
    description: 'Coordinated pre-launch, launch-week, and post-launch campaigns designed to build buzz, reviews, and sustained book sales.',
    features: [
      { title: '90-Day Launch Blueprint', desc: 'Week-by-week promotional calendar from cover reveal to release day.' },
      { title: 'ARC & Review Strategy', desc: 'Advance reader outreach to build verified launch-week social proof.' },
      { title: 'Amazon & Meta Ad Setup', desc: 'Targeted reader acquisition campaigns with clear ROI tracking.' },
      { title: 'Email Funnel Integration', desc: 'Reader magnet and newsletter sequences that turn buyers into fans.' },
    ],
  },
  {
    slug: 'author-portfolio-websites',
    title: 'Author Portfolio Websites',
    category: 'Marketing & Growth',
    description: 'Elegant, high-converting author websites that showcase your books, bio, press kit, and newsletter signup in one hub.',
    features: [
      { title: 'Bespoke Author Branding', desc: 'Custom design matched to your genre and book cover aesthetics.' },
      { title: 'Book Showcase Pages', desc: 'Direct buy links to Amazon, B&N, Apple Books, and indie retailers.' },
      { title: 'Newsletter & Lead Capture', desc: 'Built-in email opt-ins synced with Mailchimp, ConvertKit, or Brevo.' },
      { title: 'Mobile & SEO Ready', desc: 'Fast-loading, responsive pages built to rank for your author name.' },
    ],
  },
  {
    slug: 'web-design-development',
    title: 'Web Design & Development',
    category: 'Marketing & Growth',
    description: 'Custom book landing pages, series portals, and publishing microsites engineered for speed, storytelling, and conversions.',
    features: [
      { title: 'Conversion-Focused UX', desc: 'Clear reading funnels guiding visitors from trailer/sample to purchase.' },
      { title: 'Interactive Book Previews', desc: 'Embedded chapter samplers, audio clips, and review carousels.' },
      { title: 'Modern Tech Stack', desc: 'Clean, accessible code with fast Core Web Vitals performance.' },
      { title: 'Analytics & Tracking', desc: 'Full pixel and event setup to measure campaign traffic.' },
    ],
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    category: 'Marketing & Growth',
    description: 'Targeted BookTok, Instagram, Facebook, and LinkedIn content strategies that grow your reader community organically.',
    features: [
      { title: 'Platform-Tailored Content', desc: 'Quote graphics, 3D book reels, and behind-the-scenes author posts.' },
      { title: 'BookTok & Reels Scripts', desc: 'Short-form video concepts built around tropes and reader hooks.' },
      { title: 'Consistent Posting Calendar', desc: 'Structured monthly content schedules so your feed stays active.' },
      { title: 'Community Engagement', desc: 'Hashtag strategy and reader-group outreach to spark word-of-mouth.' },
    ],
  },
  {
    slug: 'organic-discovery-seo',
    title: 'Organic Discovery SEO',
    category: 'Marketing & Growth',
    description: 'Search engine and retail-algorithm optimization so readers actively searching your topic or genre find your book first.',
    features: [
      { title: 'Keyword & Niche Research', desc: 'High-intent search terms across Google, Amazon, and Goodreads.' },
      { title: 'Retail Blurb Optimization', desc: 'Hook-driven book descriptions structured for search and conversion.' },
      { title: 'Author Schema & Metadata', desc: 'Structured data markup so search engines connect your books and bio.' },
      { title: 'Content & Blog Strategy', desc: 'Topic clusters that drive evergreen organic traffic to your site.' },
    ],
  },
  {
    slug: 'pr-distribution-copywriting',
    title: 'PR Distribution & Copywriting',
    category: 'Marketing & Growth',
    description: 'Professional press releases, media kits, back-cover blurbs, and journalist outreach to earn credible media coverage.',
    features: [
      { title: 'Press Release Writing', desc: 'AP-style announcements crafted for book blogs, podcasts, and news desks.' },
      { title: 'Media & Press Kits', desc: 'Downloadable author bio, high-res covers, Q&A, and interview angles.' },
      { title: 'Sales & Blurb Copywriting', desc: 'Irresistible back-cover copy and tagline hooks that sell the story.' },
      { title: 'Podcast & Media Pitching', desc: 'Targeted outreach lists for relevant literary and niche shows.' },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_CATALOG.find((s) => s.slug === slug);
}
