# Naveenkumar S — Personal Portfolio

A modern, high-performance portfolio website for **Naveenkumar S** (Software Developer specializing in React.js, React Native, and Next.js), engineered to agency-grade quality standards (inspired by [kriha.in](https://kriha.in)).

---

## 🚀 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/) + TypeScript
- **Styling**: Sass (SCSS) Modules (`*.module.scss`) + Global Design System tokens (Zero Tailwind, Zero CSS-in-JS)
- **Smooth Scrolling**: [Lenis](https://github.com/darkroomengineering/lenis)
- **Animations & Micro-interactions**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Class Utilities**: `clsx`
- **Typography**: Inter (via `next/font/google`) with system fallbacks

---

## 🎨 Architectural Rules & Design System

1. **Zero Inline Styles**:
   - Strictly `0` occurrences of `style={{ ... }}` in JSX or `<style>` tags.
   - All styling resides in `.scss` files.
   - Dynamic states (progress, themes, active indicators) are driven by SCSS custom properties, `data-*` attributes, or Framer Motion variant/animate props.
2. **SCSS Modular Structure**:
   - `src/styles/_variables.scss`: Global design tokens and the single accent color (`#3b82f6`).
   - `src/styles/_mixins.scss`: Breakpoint mixins (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`), glassmorphism, flex helpers, and `prefers-reduced-motion`.
   - `src/styles/_animations.scss`: Keyframes for infinite marquee, glow pulse, and floating elements.
   - `src/styles/_themes.scss`: Light and Dark theme variables controlled by `[data-theme]`.
   - `src/styles/globals.scss`: CSS reset, typography, Lenis integration, and scrollbar styling.
3. **Inspired Features (kriha.in style)**:
   - **Preloader**: Branded loading screen with dynamic counter and slide-up reveal.
   - **Theme Selector**: System Default / Light / Dark toggle with persistence in `localStorage`.
   - **Navbar**: Sticky glassmorphic bar with active section tracking and slide-in mobile navigation drawer.
   - **Hero Section**: Staggered text reveal, status availability beacon, primary CTA with animated hover arrow, and quick stat cards.
   - **Infinite Marquee**: Hardware-accelerated SCSS marquee that pauses smoothly on hover.
   - **Section Headings**: Bold typography with italicized gradient accent words (`accentWord`).
   - **Core Strengths**: 4 feature cards with hover lift, subtle glowing borders, and staggered entry.
   - **Interactive Project Showcase**: Tabbed switcher between *Venba* and *EM Agri Goat Farm* with interactive browser mockups, architecture metrics, and technology chips.
   - **Timeline**: Work experience (Kriha IT Solutions) and Education/Certifications with animated vertical drawing line on scroll.
   - **Contact & WhatsApp**: Direct contact channels, interactive contact form with validation, copy-to-clipboard email feedback, and floating WhatsApp quick-chat button.
   - **Micro-interactions**: Interactive ambient cursor glow and top-anchored scroll progress bar.

---

## 📁 Project Structure

```text
portfolio/
├── public/
│   ├── robots.txt
│   └── ...
├── src/
│   ├── app/
│   │   ├── icon.svg             # Vector favicon with monogram
│   │   ├── layout.tsx           # Root layout with SEO metadata & Inter font
│   │   ├── page.tsx             # Main single-page application
│   │   └── providers.tsx        # Lenis smooth scroll & Theme Context
│   ├── components/
│   │   ├── About/               # Bio, credentials & interactive skills filter
│   │   ├── Contact/             # Direct channels, copy-email & interactive form
│   │   ├── CursorGlow/          # Ambient cursor follower
│   │   ├── FeatureCards/        # 4 core competency cards
│   │   ├── Footer/              # Quick links, social icons & back-to-top
│   │   ├── Hero/                # Hero banner with staggered animation
│   │   ├── Marquee/             # Seamless infinite tech marquee
│   │   ├── Navbar/              # Sticky header + mobile drawer + theme switcher
│   │   ├── Preloader/           # Branded initial loading screen
│   │   ├── ProjectTabs/         # Tabbed showcase with browser mockup
│   │   ├── ScrollProgress/      # Top scroll progress bar
│   │   ├── SectionHeading/      # Reusable typography component with accent word
│   │   ├── ThemeToggle/         # 3-state theme toggle (Light / System / Dark)
│   │   ├── Timeline/            # Work experience & education vertical line
│   │   └── WhatsAppButton/      # Floating pulse button (wa.me)
│   ├── data/
│   │   └── resume.ts            # SINGLE SOURCE OF TRUTH for all content
│   └── styles/
│       ├── _animations.scss
│       ├── _mixins.scss
│       ├── _themes.scss
│       ├── _variables.scss
│       └── globals.scss
├── next.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🛠️ Installation & Local Development

### 1. Prerequisites
- Node.js `18.x` or higher (Node 20+ / 22+ recommended)
- `npm` (or `pnpm` / `yarn`)

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build
```bash
npm run build
npm run start
```

---

## ✍️ How to Edit Content

All personal data, text, links, projects, and skills are stored in a single decoupled file:
📁 **`src/data/resume.ts`**

You can update any detail without touching React components:
- **Contact Details**: Update `email`, `phone`, `linkedin`, `github`, or `whatsapp`.
- **Projects**: Add or edit projects in `resumeData.projects`. Provide live URLs, features, and tech stacks.
- **Experience**: Add new roles to `resumeData.experience`.
- **Skills**: Add or categorize skills under `resumeData.skills` or `resumeData.marqueeSkills`.

---

## 🚢 Deploying to Vercel

### Option 1: Vercel Web Dashboard (Recommended)
1. Push your repository to **GitHub** or **GitLab**.
2. Go to [vercel.com](https://vercel.com) and log in.
3. Click **"Add New" → "Project"**.
4. Import your portfolio repository.
5. Vercel automatically detects Next.js:
   - **Framework Preset**: Next.js
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`
6. Click **Deploy**. Your site will be live in under 60 seconds with SSL enabled.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the interactive prompts to deploy. For production:
```bash
vercel --prod
```

---

## 📦 Assets to Supply (Checklist)

The project currently uses vector-generated logos, browser UI mockups, and dynamic badges. To personalize further with real production screenshots and photos, replace or add the following assets:

| Asset | Location / Field | Recommended Specs | Purpose |
| :--- | :--- | :--- | :--- |
| **Profile Photo** | `public/profile.jpg` | 800x800px (Square, clean background) | Replace the monogram initials in `About.tsx` with `<Image>` |
| **Venba App Screenshots** | `public/projects/venba.png` | 1920x1080px (Dashboard / Mobile app) | Embedded screenshot inside the browser/phone mockup |
| **EM Agri Farm Screenshots** | `public/projects/em-agri.png` | 1920x1080px (Storefront catalog) | Embedded screenshot inside the browser mockup |
| **OG Social Share Image** | `public/og-image.jpg` | 1200x630px | Preview image when sharing links on LinkedIn, Twitter, WhatsApp |
| **Resume PDF** | `public/Naveenkumar_Resume.pdf` | Clean 1-page PDF | Direct download link from the Navbar or Hero |
| **Custom Domain** | Vercel DNS Settings | e.g. `naveenkumar.dev` | Add CNAME / A records in your registrar |
