<div align="center">

# ⚜️ ALAZAR &amp; HIRUT SERG ⚜️
### *Interactive 3D Digital Wedding Invitation &amp; Bilingual Celebration Hub*
##### *Hawassa, Sidama, Ethiopia &bull; December 20, 2026 &bull; ታህሳስ 11 ቀን 2019 ዓ.ም*

<br/>

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.4_Bundler-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Open Graph](https://img.shields.io/badge/Open_Graph-Social_Cards_%2B_JSON--LD-B89B72?style=for-the-badge)](https://ogp.me/)
[![Vercel Ready](https://img.shields.io/badge/Vercel-Edge_Headers_%26_SPA-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![iCalendar](https://img.shields.io/badge/RFC_5545-Native_.ICS-6E7B68?style=for-the-badge)](https://datatracker.ietf.org/doc/html/rfc5545)

<br/>

```text
  ___   _       ___   _____   ___   ____         ___        _   _  ___  ____   _   _  _____      ____   _____  ____    ____ 
 /   \ | |     /   \ |__  /  /   \ |  _ \       ( _ )      | | | ||_ _||  _ \ | | | ||_   _|    / ___| | ____||  _ \  / ___|
|  *  || |    |  *  |  / /  |  *  || |_) |      / _ \/\    | |_| | | | | |_) || | | |  | |      \___ \ |  _|  | |_) || |  _ 
| ___ || |___ | ___ | / /__ | ___ ||  _ <      | (_>  <    |  _  | | | |  _ < | |_| |  | |       ___) || |___ |  _ < | |_| |
|_| |_||_____||_| |_|/_____||_| |_||_| \_\      \___/\/    |_| |_||___||_| \_\|_____/  |_|      |____/ |_____||_| \_\ \____|

                                 ✦ ALAZAR ASDESACH & HIRUT BETISO • HAWASSA, ETHIOPIA ✦
```

<p align="center">
  <b>A bilingual (Amharic &amp; English) interactive wedding web platform combining a 3D wax-seal envelope opening, H.264 streaming background cinema, HAUSER's <i>Amazing Grace</i> soundtrack, Open Graph personalized link cards, and zero-stall mobile ergonomics.</b>
</p>

<p align="center">
  <a href="#-executive-overview--design-pillars">Overview</a> •
  <a href="#-system-architecture--data-flow">Architecture</a> •
  <a href="#-media-social-og--gesture-pipelines">Media &amp; OG Pipelines</a> •
  <a href="#-z-index-layer-hierarchy">Z-Index Stack</a> •
  <a href="#-design-tokens--bilingual-typography">Design System</a> •
  <a href="#-repository-taxonomy">Repository Taxonomy</a> •
  <a href="#-quickstart--vercel-deployment">Deployment</a>
</p>

---

</div>

<br/>

## 🌟 Executive Overview & Design Pillars

**ALAZAR &amp; HIRUT SERG** is a production-engineered digital invitation built for **Villa Alpha International Hotel, Haik Dar Subcity, Hawassa**. Rather than treating a wedding invite as a static brochure, it orchestrates tactile stationery art, mobile-first video streaming, personalized `?guest=` invites, and automated social crawler previews inside a decoupled Vite + React architecture.

<table>
  <thead>
    <tr>
      <th width="33%" align="center">👑 Tactile 3D Stationery</th>
      <th width="33%" align="center">📲 Rich Social Open Graph</th>
      <th width="33%" align="center">⚡ Mobile-First Performance</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        • 3D perspective envelope unboxing (<code>1800px</code>)<br/>
        • Wax seal tap unlocks soundtrack &amp; mobile video<br/>
        • Flanking <code>Alazar</code> &amp; <code>Hirut</code> 3D portraits<br/>
        • Bilingual scripture &amp; Baroque cartouche frames
      </td>
      <td>
        • Static <code>1200×1675</code> JPEG preview (<code>og-teri.jpg</code>)<br/>
        • Build-time canonical HTTPS injection in Vite<br/>
        • Interactive <b>Share Studio</b> (Telegram &amp; WhatsApp)<br/>
        • Schema.org <code>Event</code> JSON-LD + <code>site.webmanifest</code>
      </td>
      <td>
        • Route &amp; modal code-splitting (<code>React.lazy</code>)<br/>
        • Faststart H.264 streams + matched JPEG posters<br/>
        • 30 FPS throttled <code>GoldDustCanvas</code> layers<br/>
        • Instant section rendering with zero scroll pop-in
      </td>
    </tr>
  </tbody>
</table>

### Event Snapshot

| Attribute | Details |
| :--- | :--- |
| **Couple** | **Mr. Alazar Asdesach** &amp; **Ms. Hirut Betiso** (`A&H`) |
| **Date** | **Sunday, December 20, 2026** &bull; **ታህሳስ 11 ቀን 2019 ዓ.ም** (`3:00 PM EAT / 8:00–11:30 Ethiopian Time`) |
| **Venue** | **Villa Alpha International Hotel** (`ቪላ አልፋ ኢንተርናሽናል ሆቴል`), Haik Dar Subcity, Hawassa, Ethiopia |
| **Dress Code** | **White Attire for a Perfect Day** (`ነጭ ልብስ` — white dresses &amp; tailored white suits for both women and men) |
| **Soundtrack** | **Amazing Grace — HAUSER** (`src/assets/HAUSER-Amazing-Grace.m4a`) with volume fade-in &amp; visualizer |
| **Gift Transfers** | **CBE** (`1000250851158` Alazar &amp; `1000303701277` Hirut) + **Telebirr** (`0916065045` &amp; `0968656875`) |

---

## 🏛️ System Architecture & Data Flow

The codebase follows a strict unidirectional layering model: decoupled configuration &amp; bilingual copy feed lightweight browser utilities and custom hooks, which power the root SPA router (`App.jsx`) and lazy-loaded pages.

```mermaid
flowchart TB
    classDef build fill:#1F1D1B,stroke:#D4B47C,stroke-width:2px,color:#FAF8F5;
    classDef data fill:#F0ECE4,stroke:#B89B72,stroke-width:2px,color:#1F1D1B;
    classDef core fill:#FAF8F5,stroke:#6E7B68,stroke-width:2px,color:#1F1D1B;
    classDef ui fill:#FFFFFF,stroke:#C9AF82,stroke-width:1.5px,color:#1F1D1B;

    subgraph Build ["🏗️ Build & Edge Layer"]
        HTML["index.html<br/>OG, Twitter &amp; Event JSON-LD"]:::build
        VITE["vite.config.js<br/>Canonical URL Plugin + Chunks"]:::build
        VERCEL["vercel.json / _redirects<br/>Range Streaming &amp; SPA Fallback"]:::build
    end

    subgraph Data ["📂 Tier 1: Config & Content Layer"]
        CFG["weddingConfig.js"]:::data
        SCH["scheduleData.js"]:::data
        DRS["dressCodeData.js"]:::data
        TRV["travelData.js"]:::data
        GAL["galleryData.js (CBE &amp; Telebirr)"]:::data
        FAQ["faqData.js"]:::data
        STO["storyData.js"]:::data
    end

    subgraph Logic ["⚙️ Tier 2: Hooks & Browser Engines"]
        SHARE["share.js<br/>Deep Links &amp; ?guest= Meta Sync"]:::core
        AUDIO["weddingAudio.js<br/>HAUSER HTML5 Audio Fade Engine"]:::core
        ICS["calendar.js (RFC 5545 .ICS)"]:::core
        CLIP["clipboard.js"]:::core
        HOOKS["useCountdown.js • useInView.js"]:::core
    end

    subgraph App ["🚀 Tier 3: Orchestration & Lazy Modules"]
        ROOT["App.jsx<br/>Router, Personalized Guest State &amp; Toast Bus"]:::build
        HOME["HomePage.jsx<br/>Hero, Blessing, Countdown, The Day, Gallery"]:::ui
        LAZY["Lazy Routes &amp; Modals<br/>TheDayPage • TravelStayPage • GalleryGiftsPage<br/>QnAPage • RsvpModal • ShareModal"]:::ui
        FX["FX &amp; Art Subsystems<br/>EnvelopeIntro • Side3DPortraits • LazyVideo<br/>SmoothScroll • AdaptiveScrollbar • RoyalOrnaments"]:::ui
    end

    HTML --> VITE --> VERCEL
    Data --> ROOT
    Logic --> ROOT
    ROOT --> HOME
    ROOT -. "React.lazy()" .-> LAZY
    HOME --> FX
    SHARE --> ROOT
    AUDIO --> FX
```

---

## 🔄 Media, Social OG & Gesture Pipelines

### 1. Envelope Gesture Unlock (Audio + Mobile Video)
On iOS Safari and Android Chrome, autoplay policies restrict unmuted audio and occasionally pause `<video>` elements lacking early native DOM attributes. Tapping the **Wax Seal** acts as a single trusted gesture:

```mermaid
sequenceDiagram
    actor Guest
    participant Env as EnvelopeIntro.jsx
    participant Vid as LazyVideo DOM Nodes
    participant Aud as weddingAudio.js
    participant Home as HomePage.jsx

    Guest->>Env: Tap "A&H" Wax Seal
    Env->>Aud: startFromGesture() (fade 0 -> 0.85)
    Env->>Vid: Set muted, playsinline, webkit-playsinline + play()
    Env->>Env: Animate Flap (420ms) & Rise Card (1950ms)
    Env->>Home: onRevealHero() -> Set heroReveal = true
    Note over Home,Vid: Hero streams first (eager), then Countdown & The Day buffer
    Env-->>Guest: Unmount Overlay (2600ms) -> Interactive Site
```

### 2. Dual Open Graph & Personalized `?guest=` Flow
- **Static Social Crawlers** (`TelegramBot`, `WhatsApp`, `Twitterbot`, `facebookexternalhit`): Receive static Open Graph + `summary_large_image` tags pointing to `/og-teri.jpg?v=1` (`1200×1675`, `229 kB`), automatically rewritten at build time to `https://<host>/og-teri.jpg?v=1` via `openGraphAbsoluteUrlPlugin()` in `vite.config.js`.
- **Personalized Guest Links** (`https://<host>/?guest=Selamawit+%26+Family`): Generated inside `ShareModal.jsx`; automatically greets the guest on the 3D envelope paper, displays a personalized header in `#blessing`, updates `document.title` / client `<meta>` tags, and pre-fills the RSVP form.

---

## 🗂️ Z-Index Layer Hierarchy

```text
┌─────────┬──────────────────────────────────┬───────────────────────────────────────────────┐
│ Z-Index │ Component / Layer                │ Structural Responsibility                     │
├─────────┼──────────────────────────────────┼───────────────────────────────────────────────┤
│  z-0    │ LazyVideo / LuminousArchHeroArt  │ Background 25fps cinema &amp; palace arch SVG     │
│  z-10   │ Side3DPortraits / GoldDustCanvas │ Flanking 3D medallions &amp; 30fps particle layer │
│  z-20   │ Hero Titles, Cards &amp; Sections    │ Main typography, stationery cards &amp; galleries │
│  z-30   │ AdaptiveScrollbar / Wayfinder    │ Section-aware track &amp; Floating Audio/Top bar  │
│  z-40   │ Navbar                           │ Scroll-responsive header with hairline meter  │
│  z-50   │ EnvelopeIntro / Modals / Drawer  │ Unboxing overlay, ShareModal, RsvpModal, Menu │
└─────────┴──────────────────────────────────┴───────────────────────────────────────────────┘
```

---

## 🎨 Design Tokens & Bilingual Typography

### Color Palette

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Warm Alabaster** | `#FAF8F5` | Primary editorial paper canvas &amp; crisp card backdrop |
| **Warm Linen** | `#F0ECE4` | Raised card surfaces, soft frames &amp; alternating sections |
| **Espresso Charcoal** | `#1F1D1B` | Primary typography, dark luxury footer &amp; Hero backdrop |
| **Champagne Gold** | `#B89B72` | Fine hairlines, corner filigree, monograms &amp; crests |
| **Luminous Gold** | `#D4B47C` | Wax seal accents, countdown framing &amp; interactive glow |
| **Olive Sage** | `#6E7B68` | Bridal party accent, RSVP &amp; primary direction actions |

### Typographic Stack
- **Display &amp; Bilingual Body (`Cormorant Garamond` + `Noto Serif Ethiopic`)**: Editorial headings, English copy, and Ethiopic script (`ታህሳስ 11 ቀን 2019 ዓ.ም`).
- **Calligraphy (`Pinyon Script`)**: Monogram (`A&H`), couple signatures, and section flourishes.
- **UI Controls (`Plus Jakarta Sans`)**: Uppercase tracked micro-labels, navigation pills, countdown tags, and buttons.

---

## 📂 Repository Taxonomy

```text
Alazar-Serg/
├── index.html                           # Entry HTML, Google Fonts, Open Graph, Twitter Card & Event JSON-LD
├── package.json                         # Scripts: dev, build, preview, deploy, deploy:preview
├── vite.config.js                       # Canonical OG URL Vite plugin + vendor chunk splitting
├── vercel.json                          # Vercel SPA rewrites, immutable cache, Byte-Range MP4/M4A headers
├── tailwind.config.js                   # Font families, gold/espresso palette & utility config
├── postcss.config.js                    # PostCSS + Autoprefixer
├── README.md                            # Architecture & operations manual
│
├── public/
│   ├── og-teri.jpg                      # 1200x1675 (229 kB) Open Graph social share preview portrait
│   ├── favicon.svg / favicon.png        # Custom A&H monogram icons
│   ├── site.webmanifest                 # PWA home-screen install metadata
│   ├── robots.txt                       # Explicit allow rules for social preview bots
│   └── _redirects                       # Netlify / Cloudflare Pages SPA fallback
│
└── src/
    ├── main.jsx                         # React 18 root mount
    ├── index.css                        # Global typography, silk keyframes, marquee & custom scrollbar rules
    ├── App.jsx                          # Root SPA state, deep-link route/guest parser & lazy modals
    │
    ├── config/
    │   └── weddingConfig.js             # Couple names, phones, ISO date, Hawassa coordinates & scripture
    │
    ├── data/
    │   ├── dressCodeData.js             # White Attire guidelines & palette styling notes
    │   ├── faqData.js                   # Guest Q+A entries (RSVP, White Attire, Hawassa travel, diet)
    │   ├── galleryData.js               # Gallery metadata, Wishing Well & CBE/Telebirr accounts
    │   ├── scheduleData.js              # Weekend & Sunday Ethiopian-time Wedding Day programs
    │   ├── storyData.js                 # Couple milestones & weekend highlight previews
    │   └── travelData.js                # ADD/AWA flights, Villa Alpha & lakeside resorts, expressway guide
    │
    ├── hooks/
    │   ├── useCountdown.js              # Live EAT countdown chronometer (2026-12-20T14:00:00+03:00)
    │   └── useInView.js                 # Immediate visibility / viewport reference hook
    │
    ├── utils/
    │   ├── calendar.js                  # RFC 5545 .ICS calendar invite exporter
    │   ├── clipboard.js                 # Clipboard API helper with legacy fallback
    │   ├── share.js                     # URL slug/guest parser, Telegram/WhatsApp share intents & meta sync
    │   └── weddingAudio.js              # HTML5 Audio controller for HAUSER-Amazing-Grace.m4a
    │
    ├── assets/
    │   ├── HAUSER-Amazing-Grace.m4a     # Wedding soundtrack (2.99 MB)
    │   └── web/                         # Web-optimized JPGs, 25fps faststart MP4s & matching posters
    │
    ├── components/
    │   ├── art/                         # Bespoke SVG scenes, Hawassa map, RoyalOrnaments & DressCode art
    │   ├── common/                      # Navbar, Footer, ShareModal, RsvpModal, ClassicalMusicPlayer,
    │   │                                # CoupleContacts, SectionWayfinder, Toast
    │   └── fx/                          # EnvelopeIntro, Side3DPortraits, GoldDustCanvas, PhotoLightbox,
    │                                    # AdaptiveScrollbar, SmoothScroll, TiltCard, Reveal, GoldScratchCard
    │
    └── pages/
        ├── HomePage.jsx                 # Hero, Blessing Card, Countdown, The Day, Filmstrip, Gallery, Banner
        ├── TheDayPage.jsx               # Interactive timeline, Hawassa map & White Attire guide
        ├── TravelStayPage.jsx           # Flights, hotels, transfers & Hawassa local guide
        ├── GalleryGiftsPage.jsx         # Full gallery, wishing well & CBE/Telebirr gift cards
        └── QnAPage.jsx                  # Searchable accordion FAQ & contact strip
```

---

## 🛠️ Quickstart & Vercel Deployment

### Prerequisites
- **Node.js** `>= 18.0.0`
- **npm** `>= 9.0.0`

```bash
# 1. Install dependencies
npm install

# 2. Start local Vite dev server (LAN-accessible)
npm run dev -- --host

# 3. Build optimized production output
npm run build

# 4. Preview production dist/ bundle locally
npm run preview -- --host

# 5. Deploy directly to Vercel Production
npm run deploy
```

> [!TIP]
> **Production Open Graph Domain Injection:** When deploying on Vercel, Netlify, or Cloudflare Pages (or setting `VITE_SITE_URL=https://your-domain.com`), `vite.config.js` automatically rewrites `/og-teri.jpg?v=1`, `og:url`, `rel="canonical"`, and JSON-LD `"url"` to your live `https://` origin.

---

## ⚡ Verified Production Bundle Profile

```text
dist/index.html                                  4.39 kB │ gzip:  1.45 kB
dist/og-teri.jpg                               229.45 kB (1200x1675 Open Graph Preview)
dist/assets/index-[hash].css                   101.24 kB │ gzip: 16.01 kB
dist/assets/index-[hash].js                    138.31 kB │ gzip: 38.06 kB  (Lazy-split routes & vendor chunks)
dist/assets/react-vendor-[hash].js             134.67 kB │ gzip: 43.23 kB
dist/assets/icons-vendor-[hash].js              31.22 kB │ gzip:  8.55 kB
dist/assets/weddingcars-[hash].mp4           1,487.95 kB (24 fps faststart)
dist/assets/herosectionvideo-[hash].mp4      5,114.49 kB (25 fps faststart)
dist/assets/secondvideo-[hash].mp4           5,089.37 kB (25 fps faststart)
dist/assets/HAUSER-Amazing-Grace-[hash].m4a  2,991.92 kB (Audio soundtrack)
```

---

<div align="center">

### ⚜️ ALAZAR &amp; HIRUT SERG ⚜️
*December 20, 2026 &bull; ታህሳስ 11 ቀን 2019 ዓ.ም &bull; Villa Alpha International Hotel, Hawassa*

</div>
