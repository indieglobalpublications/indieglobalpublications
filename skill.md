# skill.md — Indie Global Publications
## SEO & Code Standards Enforcement File
> All code generated for this project MUST comply with these rules.

---

## 1. SEO Architecture Rules
- Every page MUST export a `generateMetadata()` function with `title`, `description`, `keywords`, `openGraph`, `twitter`, and `alternates.canonical`.
- All locale variant pages (`/us/`, `/uk/`) MUST include reciprocal `hreflang` alternate links.
- No page may be more than **3 clicks deep** from the homepage.
- Every service/landing page MUST include a JSON-LD `<script>` with the appropriate schema type.

## 2. Image Rules
- ALL images MUST use `next/image` with explicit `width` and `height` props.
- Hero/above-the-fold images MUST have the `priority` prop set to `true`.
- All source images MUST be `.webp` or `.avif` format.
- Never use unsized or layout-shifting images (CLS budget: < 0.1).

## 3. Schema Requirements (per page type)
| Page Type | Required JSON-LD |
|---|---|
| Homepage | `Organization` + `WebSite` + `SearchAction` |
| Service pages | `Service` (nested in `Organization`) + `FAQPage` |
| About / Team | `Person` with `sameAs` for E-E-A-T |
| Distribution | `ItemList` of retail partners |
| FAQ | `FAQPage` with all Q&As |

## 4. Component Standards
- All reusable UI components live in `src/components/`.
- Glassmorphism cards use the `.glass-card` utility class defined in `globals.css`.
- All interactive elements MUST have accessible `aria-label` attributes.
- Dark mode is the **default** — never assume light mode.

## 5. Performance Budget
| Metric | Target |
|---|---|
| LCP | < 2.5s |
| CLS | < 0.1 |
| INP | < 200ms |
| First Load JS | < 150kB per route |

## 6. Brand Token Enforcement
- Primary dark background: `#101D42` (Midnight Blue)
- Accent: `#00A86B` (Global Emerald)
- Secondary text/borders: `#C0C0C0` (Metallic Silver)
- Never use generic red/blue/green — always use brand tokens.

## 7. Motion Design Rules
- Use CSS transitions for hover effects (no heavy JS animation libraries).
- Scroll-reveal animations use `Intersection Observer` only.
- All transitions ≤ 300ms for UI feedback, ≤ 600ms for reveal animations.
- Respect `prefers-reduced-motion` media query.

## 8. International SEO
- `/us/` and `/uk/` subdirectory pages MUST mirror the homepage with locale-adapted copy.
- Root `/` serves as `x-default` hreflang.
- All locale pages include `<link rel="alternate" hreflang="..." href="...">` in metadata.

## 9. Internal Linking
- Every page MUST link back to its parent silo hub.
- Every silo hub MUST be linked from the homepage.
- Breadcrumb navigation MUST be present on all sub-pages with `BreadcrumbList` schema.
