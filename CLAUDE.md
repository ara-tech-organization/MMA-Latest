# MMA Higher Secondary School — Project Master Prompt

## Project Overview
This is the official website for **MMA Higher Secondary School**, located in Pappanadu, Orathanadu Taluk, Thanjavur District, Tamil Nadu – 614626. The site is built with React + Vite and deployed as a static site. It serves prospective parents, students, and the community.

**Tech Stack**
- React 19 + Vite 8
- React Router DOM (client-side routing, BrowserRouter)
- Lucide React (all icons — no emojis anywhere)
- Google Fonts: Poppins (weights 300–900)
- Pure CSS (no Tailwind, no CSS-in-JS library)
- No backend — forms are client-side only (UI state, no actual submission)

---

## File Structure

```
src/
  assets/
    Logo .png         ← School logo (IMPORTANT: filename has a space — "Logo .png")
  components/
    Navbar.jsx        ← Fixed sticky navbar, mobile hamburger drawer
    Footer.jsx        ← 4-column dark-gradient footer
  pages/
    Home.jsx          ← Hero, stats, highlights, Why Choose, CTA banner
    About.jsx         ← Overview, Vision/Mission, Why Choose, messages
    Academics.jsx     ← Timeline levels, streams, methodology
    Facilities.jsx    ← 8 facility cards
    Admissions.jsx    ← 4-step process, documents, enquiry form
    Achievements.jsx  ← Stats, achievement cards, milestones timeline
    Gallery.jsx       ← Category filter + gradient placeholder tiles
    Contact.jsx       ← Info cards, map placeholder, contact form
  App.jsx             ← Router + IntersectionObserver scroll animations
  index.css           ← Complete design system (variables, utilities, animations)
  App.css             ← Empty (cleared)
  main.jsx            ← ReactDOM.createRoot entry point
index.html            ← Poppins font link, page title
```

---

## Design System

### Color Palette — School Logo Colors (CSS Variables in index.css)

The theme is derived directly from the MMA School logo colors: **deep navy blue**, **emerald green**, and **amber gold**.

| Variable | Value | Usage |
|---|---|---|
| `--primary` | `#1a237e` | Navy-900 — primary buttons, icons, headings accent |
| `--primary-light` | `#1565c0` | Navy-800 — gradient end, hover states |
| `--primary-dark` | `#0d1757` | Navy-950 — dark hover, active states |
| `--primary-gradient` | `135deg, #1a237e → #1565c0` | Buttons, hero CTAs, icon boxes |
| `--primary-50` | `#e8eaf6` | Section alt backgrounds |
| `--primary-100` | `#c5cae9` | Icon box backgrounds, tag backgrounds |
| `--primary-200` | `#9fa8da` | Borders on hover |
| `--primary-300` | `#7986cb` | Dividers, subtle borders |
| `--accent-green` | `#2e7d32` | Emerald — logo tree leaves color |
| `--accent-green-light` | `#4caf50` | Lighter emerald for gradients |
| `--accent-gold` | `#e65100` | Amber/gold — logo cupped hands color |
| `--accent-gold-light` | `#ff8f00` | Lighter amber for gradients |
| `--text-primary` | `#0a0d2e` | Headings |
| `--text-secondary` | `#374151` | Body text |
| `--text-muted` | `#6b7280` | Descriptions, subtitles |
| `--bg` | `#ffffff` | Page background (white theme always) |
| `--bg-secondary` | `#f0f4ff` | Alternating section backgrounds |
| `--border` | `#c5cae9` | Default borders |
| `--border-light` | `#e8eaf6` | Subtle borders |
| `--shadow-card` | navy-tinted shadow | Card default shadow |
| `--shadow-xl` | deeper navy shadow | Card hover shadow |

### Card Color Palette (use these for multi-colored card sets)
When cards need individual accent colors, use only these school-themed colors — **never purple**:
- Navy: `#1a237e` / `#1565c0` / `#0d47a1`
- Green: `#2e7d32` / `#059669` / `#16a34a`
- Gold/Amber: `#e65100` / `#d97706` / `#b45309`
- Teal/Cyan: `#0891b2` / `#0e7490`
- Red (sparingly): `#dc2626`
- Blue variants: `#2563eb` / `#1d4ed8`

### What NOT to use
- **Never use purple**: `#7c3aed`, `#a855f7`, `#6d28d9`, `#c084fc`, `#9333ea` — these are NOT school colors
- Never use pink or rose tones

### Typography
- Font: `Poppins` (Google Fonts, loaded in index.html)
- Headings: weight 700–900
- Section titles: `2.5rem`, weight 800
- Body: `0.875rem–1rem`, weight 400–500
- Tags/labels: `0.7rem`, weight 700, `letter-spacing: 2px`, uppercase

### Spacing
- Section padding: `90px 0` (desktop), `56px 0` (mobile)
- Container max-width: `1200px`, padding `0 1.5rem`
- Card padding: `2rem`
- Grid gap: `24px–40px`

### Radius
- Cards: `--radius-lg` = `16px`
- Buttons: `--radius` = `12px`
- Icon boxes: `--radius` = `12px`

---

## Logo Display

- **File**: `src/assets/Logo .png` — IMPORTANT: filename has a space, import as `import logo from '../assets/Logo .png'`
- **Design**: Open book + globe + tree + cupped hands crest, text "MMA SCHOOL", "Striving for Excellence"
- **Background**: Black (original PNG is not transparent)
- **How to display with transparent background**: Use a hidden SVG `feColorMatrix` filter to key out the black background. Add this SVG once in the component (e.g. Navbar.jsx), then apply `filter: url(#logo-remove-black)` to the `<img>`:

```jsx
{/* Hidden SVG filter — makes black pixels transparent */}
<svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
  <defs>
    <filter id="logo-remove-black">
      <feColorMatrix type="matrix"
        values="1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                6 6 6 0 -1" />
    </filter>
  </defs>
</svg>

{/* Logo usage — no container background needed */}
<img src={logo} alt="MMA School Logo"
  style={{ width: 46, height: 46, objectFit: 'cover', filter: 'url(#logo-remove-black)' }} />
```

- The `feColorMatrix` keys out near-black pixels: A' = 6R + 6G + 6B - 1. Black (0,0,0) → A=0 (transparent). Colored pixels have luminance > 0 → remain visible.
- In the **Footer** (dark background), the same filter is used — the transparent areas simply show the footer's dark background.
- **No need for a dark wrapper div** around the logo anywhere.

---

## Hero Parallax Pattern

All page heroes use the same parallax system. Inspired by CSS `background-attachment: fixed` parallax (like mmakalvi.com) but implemented via scroll listeners for React compatibility.

### Hero Hero Structure (copy this pattern for every page hero):
```jsx
import { useRef, useEffect } from 'react'

// In component:
const patternRef = useRef(null)
const heroTextRef = useRef(null)

useEffect(() => {
  const onScroll = () => {
    const y = window.scrollY
    if (patternRef.current) patternRef.current.style.transform = `translateY(${y * 0.42}px)`
    if (heroTextRef.current) heroTextRef.current.style.transform = `translateY(${y * 0.13}px)`
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  return () => window.removeEventListener('scroll', onScroll)
}, [])

// In JSX:
<div className="page-hero" style={{ background: 'linear-gradient(135deg, #060d30 0%, #0d2060 45%, #1565c0 100%)' }}>
  {/* Parallax dot layer */}
  <div ref={patternRef} className="parallax-layer" style={{
    position: 'absolute', inset: '-20%',
    backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)',
    backgroundSize: '36px 36px',
  }} />
  {/* Accent orbs — use float/float2 keyframe animations */}
  <div style={{ position:'absolute', width:380, height:380, borderRadius:'50%',
    background:'radial-gradient(circle, rgba(21,101,192,0.18) 0%, transparent 70%)',
    top:-80, right:-60, animation:'float 9s ease-in-out infinite' }} />
  <div style={{ position:'absolute', width:280, height:280, borderRadius:'50%',
    background:'radial-gradient(circle, rgba(46,125,50,0.1) 0%, transparent 70%)',
    bottom:-60, left:-30, animation:'float2 12s ease-in-out infinite' }} />

  {/* Hero content — drifts slightly on scroll */}
  <div ref={heroTextRef} className="parallax-layer page-hero-content container">
    <div className="page-hero-tag"><Icon size={12} /> Page Name</div>
    <h1>Page Title</h1>
    <p>Page subtitle text here.</p>
    <div className="breadcrumb">
      <Link to="/">Home</Link>
      <span>/</span>
      <span>Page Name</span>
    </div>
  </div>
</div>
```

### Hero Background Gradients Per Page
| Page | Background |
|---|---|
| Home | `linear-gradient(135deg, #060d30 0%, #0a1a5c 32%, #0d47a1 66%, #1565c0 100%)` |
| About | `linear-gradient(135deg, #060d30 0%, #0a1a5c 45%, #1565c0 100%)` |
| Academics | `linear-gradient(135deg, #060d30 0%, #0d2357 45%, #0d47a1 100%)` |
| Facilities | `linear-gradient(135deg, #060d30 0%, #0d2b6b 45%, #1565c0 100%)` |
| Admissions | `linear-gradient(135deg, #060d30 0%, #0d2060 45%, #1565c0 100%)` |
| Achievements | `linear-gradient(135deg, #060d30 0%, #0b1d5e 45%, #1a237e 100%)` |
| Gallery | `linear-gradient(135deg, #060d30 0%, #0d2357 45%, #0d47a1 100%)` |
| Contact | `linear-gradient(135deg, #060d30 0%, #0a1f60 45%, #1565c0 100%)` |

---

## Scroll Animation System

Implemented in `App.jsx` via `IntersectionObserver`. On every route change, the observer re-initialises.

**Usage in JSX:**
```jsx
<div data-animate>...</div>              // fade up (default)
<div data-animate="fade-left">...</div>  // slide from left
<div data-animate="fade-right">...</div> // slide from right
<div data-animate="scale">...</div>      // scale in

// Stagger delays via className:
<div data-animate className="delay-1">...</div>  // 0.1s
<div data-animate className="delay-2">...</div>  // 0.2s
// ... up to delay-6 (0.6s)
```

---

## Reusable CSS Classes

```css
/* Layout */
.container          /* max-width 1200px, centered */
.section            /* 90px vertical padding */
.section-alt        /* bg-secondary (#f0f4ff) */
.grid-2col          /* 2-col grid, collapses to 1 on mobile */
.form-2col          /* 2-col form grid, collapses on mobile */

/* Section Headers */
.section-header     /* centered, margin-bottom 64px */
.section-tag        /* navy pill label above heading */
.section-title      /* 2.5rem, weight 800 */
.section-subtitle   /* muted, max-width 580px */
.divider            /* navy gradient underline bar */
.gradient-text      /* navy gradient text fill */

/* Buttons */
.btn                /* base button */
.btn-primary        /* navy gradient, white text */
.btn-secondary      /* white bg, navy border */
.btn-outline        /* transparent, white border (for dark bg) */
.btn-lg             /* larger padding/font size */

/* Cards */
.card               /* white bg, shadow, border, hover lift */
.icon-box           /* 56×56 navy gradient square */
.icon-box-sm        /* 44×44 */
.icon-box-lg        /* 72×72 */
.icon-box-light     /* primary-100 bg, primary color icon */

/* Page Hero */
.page-hero          /* dark gradient hero, min-height 460px, overflow hidden */
.parallax-layer     /* will-change: transform for GPU parallax */
.page-hero-content  /* positioned content wrapper, white text */
.page-hero-tag      /* white semi-transparent pill label */
.breadcrumb         /* Home / Page trail, white text */

/* Forms */
.form-group / .form-label / .form-input  /* styled inputs */
```

---

## Pages — Content Summary

### Home (`/`)
- **Hero**: full-viewport dark navy gradient, 3 animated orbs, parallax dots + content, scroll indicator
- **Highlights**: 6 cards (Academic Excellence, Smart Classrooms, Faculty, Sports, Safety, Values)
- **Why Choose**: 2-col split — checklist left, icon cards right
- **CTA Banner**: navy gradient background, "Begin Your Journey" section

### About (`/about`)
- Parallax hero
- Overview + stats grid (1200+, 60+, 25+, 98%)
- Vision & Mission cards + mission points checklist
- 8 Why Choose cards with icons
- Chairman's Message + Principal's Message cards

### Academics (`/academics`)
- Parallax hero
- Timeline: 5 levels (KG → Higher Secondary) alternating left/right with icon dots
- 4 streams with subject lists (Maths CS, Bio, Commerce+CA, Commerce+Accountancy)
- 6 methodology cards

### Facilities (`/facilities`)
- Parallax hero
- 8 facility cards with color-coded top accent bar and icon
- Additional amenities chips

### Admissions (`/admissions`)
- Parallax hero
- 4-step process cards with step numbers
- Documents checklist + contact info block
- Enquiry form (Student Name, Parent Name, Phone, Class, Message)

### Achievements (`/achievements`)
- Parallax hero
- Stats banner (98%, 75+, 1200+, 150+, 25+ years)
- 6 achievement cards with individual stats (use school color palette — no purple)
- Milestones timeline (2000 → 2024) with icon dots

### Gallery (`/gallery`)
- Parallax hero
- Filter tabs: All, Annual Day, Sports Day, Science Expo, Cultural, Classroom, Independence Day, Pongal
- 12 gradient placeholder tiles in school color palette (replace with `<img>` when real photos available)

### Contact (`/contact`)
- Parallax hero
- 4 info cards: Address (navy), Phone (green), Email (blue), Office Hours (gold)
- Map placeholder with Google Maps link
- Social links row (Facebook, Instagram, YouTube)
- Contact form

---

## School Information

| Field | Value |
|---|---|
| School Name | MMA Higher Secondary School |
| Short Name | MMA School |
| Tagline | "Educating Minds, Inspiring Futures." |
| Motto | "Striving for Excellence" (from logo) |
| Address | Pappanadu, Orathanadu Taluk, Thanjavur District, Tamil Nadu – 614626 |
| Phone 1 | 04372 – 290566 |
| Phone 2 | 04372 – 290577 (Higher Secondary) |
| Mobile / WhatsApp | 96009 61334 |
| Email | mmaschoolpappanadu@gmail.com |
| Levels | LKG–UKG, I–V, VI–VIII, IX–X, XI–XII |
| Streams (HS) | Maths+CS, Bio Science, Commerce+CA, Commerce+Accountancy |

---

## Navbar

- Fixed sticky, 72px height
- Scrolled state: backdrop-blur, subtle navy shadow, white bg `rgba(255,255,255,0.95)`
- Logo left (with SVG filter for transparent bg), nav links center-right, "Apply Now" CTA button
- Mobile: hamburger opens right-side drawer (300px wide, slide-in)
- Breakpoint: collapses to hamburger at `≤1024px`
- Active link: `background: var(--primary-100)`, `color: var(--primary)`

---

## Development Notes

- Run dev server: `npm run dev` → `http://localhost:5173` (or 5174 if port busy)
- Build: `npm run build`
- All icons from `lucide-react` — no emojis anywhere
- Social media icons: `Share2` (Facebook), `Camera` (Instagram), `PlayCircle` (YouTube) — lucide-react does not export brand icons
- Scroll to top on every route change (in `ScrollAnimations` component in App.jsx)
- Forms are UI-only (no backend) — submission shows success message for 4–5s then resets
- Logo .png is ~7MB — consider optimising to WebP for production
- Gallery tiles are gradient placeholders — replace `background: gradient` with `<img src={...} />` when real photos are available
- Logo filename has a space: `Logo .png` — always import as `import logo from '../assets/Logo .png'`

---

## Design Principles to Maintain

1. **White background** — page bg is always `#ffffff`, never dark mode
2. **Poppins only** — never use system-ui or other fonts
3. **No emojis** — use Lucide icons exclusively
4. **Navy/Green/Gold theme** — primary is `var(--primary)` (#1a237e navy), accents are green (#2e7d32) and gold (#e65100). **Never use purple (#7c3aed or similar)**
5. **Logo transparent** — always use the SVG `feColorMatrix` filter to remove the black PNG background; never use a dark wrapper div
6. **Premium feel** — cards always have hover lift (`translateY(-6px)`) and shadow upgrade
7. **Smooth animations** — transitions are `0.3s cubic-bezier(0.4,0,0.2,1)`
8. **Consistent section structure** — every section has: tag → title → divider → content
9. **CTAs** — every page ends with a navy gradient CTA banner linking to `/admissions`
10. **Hero parallax** — every page hero uses the parallax dot layer + floating orbs + heroTextRef scroll drift pattern
