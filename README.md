# Vansh Bhardwaj — Full-Stack Developer Portfolio

A clean, responsive, production-ready developer portfolio built with **React 19**, **Vite**, and **Tailwind CSS v4** for **Vansh Bhardwaj**, a B.Tech Computer Science and Engineering student at Quantum University focused on MERN stack development, backend architecture, and algorithmic problem solving.

---

## 1. Project Overview

This portfolio presents Vansh Bhardwaj's engineering identity, verified full-stack and frontend projects, technical stack, core computer science foundations, Codolio competitive programming profile, education, and direct contact links. Every project summary, architecture highlight, and coding statistic is grounded in actual repository implementations and verified public profile data—without invented experience, synthetic metrics, or placeholder demo URLs.

---

## 2. Features

- **Responsive Navigation Bar**: Sticky header with active section tracking via `IntersectionObserver`, personal monogram logo, smooth anchor navigation, GitHub / LinkedIn / Codolio links, accessible mobile menu drawer (with `Escape` dismissal), and a dark/light theme toggle.
- **Hero Section**: Prominent profile photograph (`public/images/profile.jpg`) with high fetch priority (`fetchPriority="high"`), role badges, grounded engineering introduction, primary CTA buttons (`Explore Projects`, `Contact Me`), and developer profile links (GitHub, LinkedIn, Codolio).
- **About Me**: Personal and engineering background paired with four core focus areas (Backend & API Architecture, Full-Stack Application Delivery, Algorithmic Problem Solving, and Systems-Level Curiosity).
- **Structured Technical & Professional Skills**: Six technical and CS categories (Programming Languages, Frontend Development, Backend Development, Database, Developer Tools, Core Computer Science) visually separated from Professional Abilities—with zero fake percentage bars.
- **Projects Showcase**: Detailed architectural cards for all three GitHub repositories (`Youtube_Management_Platform`, `Project-Management-Platform-Backend`, and `Project-Dr-Akshay-Bhardwaj`), highlighting real features, engineering decisions, tech stacks, working GitHub links, and live Vercel deployment links (with a safe non-navigating fallback whenever `liveUrl` is left empty).
- **Dedicated Coding Profiles Section (Codolio)**: Displays verified Codolio summary statistics (`313` problems solved, `31` contests attended, `136` active days, `8` connected platforms) and per-platform breakdowns with a direct link to the public Codolio profile.
- **Education Timeline**: Clean academic card showing B.Tech in Computer Science and Engineering at Quantum University (3rd Year, 5th Semester) and core CS focus areas.
- **Direct Contact & Footer**: Authentic direct outreach cards (LinkedIn, GitHub, Codolio, plus optional Email when configured) without fake submission forms, followed by a footer with navigation links, social profiles, and a dynamically generated copyright year.
- **Accessibility & Performance**: Semantic HTML landmarks, skip-to-content link, `:focus-visible` outlines, `prefers-reduced-motion` compliance, `color-scheme` theming, SEO Open Graph/Twitter metadata, and lightweight CSS transitions.

---

## 3. Technologies Used

- **UI Library**: React 19
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + CSS custom properties
- **Icons**: Lucide React + custom accessible inline SVG brand icons
- **Testing**: Vitest, React Testing Library, `@testing-library/jest-dom`, `@testing-library/user-event`, jsdom
- **Linting**: ESLint 9 (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## 4. Project Folder Structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   └── images/
│       └── profile.jpg          # Profile photograph displayed in the Hero section
├── src/
│   ├── components/
│   │   ├── About.jsx            # Personal story & engineering focus cards
│   │   ├── BrandIcons.jsx       # Accessible SVG icons for GitHub, LinkedIn, Codolio
│   │   ├── CodingProfiles.jsx   # Dedicated Codolio profile & verified stats section
│   │   ├── Contact.jsx          # Direct profile links & optional email card
│   │   ├── Education.jsx        # Academic timeline card
│   │   ├── Footer.jsx           # Site links, social links, dynamic copyright year
│   │   ├── Hero.jsx             # Hero intro, CTAs, developer links, profile photo
│   │   ├── Navbar.jsx           # Sticky nav, active indicator, theme toggle, mobile drawer
│   │   ├── Projects.jsx         # Project showcase cards with safe liveUrl handling
│   │   ├── Reveal.jsx           # Accessible scroll reveal wrapper
│   │   ├── SectionHeader.jsx    # Reusable section eyebrow, heading, description
│   │   └── Skills.jsx           # Technical categories + separated professional skills
│   ├── data/
│   │   └── portfolioData.js     # Centralized configuration for all portfolio content
│   ├── hooks/
│   │   ├── useActiveSection.js  # IntersectionObserver active nav tracking
│   │   ├── useReveal.js         # IntersectionObserver reveal hook
│   │   └── useTheme.js          # Dark/light theme state persisted in localStorage
│   ├── test/
│   │   └── setup.js             # Vitest & Testing Library setup
│   ├── App.jsx                  # Root layout assembling all sections
│   ├── App.test.jsx             # Automated UI, accessibility, and link verification tests
│   ├── index.css                # Tailwind import, color tokens, motion & focus rules
│   └── main.jsx                 # React application entrypoint
├── eslint.config.js             # ESLint flat config
├── index.html                   # Document metadata, SEO tags, font loading, theme bootstrap
├── package.json                 # Scripts and dependencies
├── vercel.json                  # Vercel Vite deployment configuration
├── vite.config.js               # Vite + Tailwind + Vitest configuration
└── README.md
```

---

## 5. Installation Instructions

### Prerequisites

- **Node.js** `v18+` (developed and verified on `v22`)
- **npm** `v9+`

### Install Dependencies

```bash
git clone https://github.com/its-VanshB/Portfolio.git
cd Portfolio
npm install
```

---

## 6. How to Run Locally

Start the Vite development server with hot module replacement:

```bash
npm run dev
```

Open the local URL printed in the terminal (by default `http://localhost:5173`).

---

## 7. How to Build for Production

Generate the optimized static bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally before deploying:

```bash
npm run preview
```

---

## 8. How to Run Tests & Linting

Execute the Vitest test suite:

```bash
npm test
```

Run tests in watch mode during development:

```bash
npm run test:watch
```

Run ESLint static analysis across all source and test files:

```bash
npm run lint
```

---

## 9. How to Replace the Profile Photograph

1. Prepare a clear, well-lit headshot/portrait image (`.jpg` format recommended, ~400–1200 px wide for fast loading).
2. Replace the existing file at:

```text
public/images/profile.jpg
```

3. Keep the filename `profile.jpg` (or update `personalInfo.profileImage` in `src/data/portfolioData.js`).
4. If the new photo has a different subject framing, adjust the `object-[...]` class on the hero `<img>` in `src/components/Hero.jsx` (for example `object-center` or `object-top`).

---

## 10. How to Add or Update Projects

All portfolio content is managed centrally in `src/data/portfolioData.js`.

To add a new project or edit an existing one, update the `projects` array in `src/data/portfolioData.js`:

```js
{
  id: 'unique-project-slug',
  name: 'Project Display Name',
  repoName: 'Repository_Name',
  category: 'Full-Stack MERN · Category',
  summary: 'One-sentence summary of the project.',
  description: 'Detailed description based on actual implementation.',
  architecture: 'Summary of backend, database, and frontend architecture.',
  engineeringDecisions: [
    'Notable technical decision or problem solved in code.',
  ],
  features: [
    'Key implemented feature.',
  ],
  technologies: ['Node.js', 'Express', 'MongoDB', 'React'],
  repoUrl: 'https://github.com/its-VanshB/Repository_Name',
  liveUrl: '', // Leave empty ("") until deployed
}
```

> You can also enable a direct Email contact card at any time by setting `personalInfo.email` in `src/data/portfolioData.js`.

---

## 11. How to Add or Update Live Project URLs

Every project entry in `src/data/portfolioData.js` includes a `liveUrl` field. When populated with a valid `https://` URL, the card renders an active external **Live Project** link opening in a new tab; if left empty (`""`), the control renders as a disabled non-navigating button so visitors never hit a dead link.

To update a live deployment URL:

1. Open `src/data/portfolioData.js`.
2. Locate the target object in the `projects` array.
3. Update `liveUrl` with your deployment URL:

```js
liveUrl: 'https://your-live-deployment.vercel.app',
```

4. Save and rebuild.

---

## 12. Deployment Instructions (Vercel)

This repository includes `vercel.json` pre-configured for Vite.

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Push this project to a GitHub repository under your account (`https://github.com/its-VanshB`).
2. Sign in to [Vercel](https://vercel.com) with GitHub and click **Add New → Project**.
3. Import your portfolio repository.
4. Confirm the detected build settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. Subsequent pushes to your default branch will trigger automatic production deployments.

### Option B: Deploy via Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

---

## 13. GitHub Repository & Profile Information

- **Author**: Vansh Bhardwaj
- **Portfolio Repository**: [https://github.com/its-VanshB/Portfolio](https://github.com/its-VanshB/Portfolio)
- **GitHub Profile**: [https://github.com/its-VanshB](https://github.com/its-VanshB)
- **LinkedIn**: [https://www.linkedin.com/in/vansh-bhardwaj-36404b278/](https://www.linkedin.com/in/vansh-bhardwaj-36404b278/)
- **Codolio**: [https://codolio.com/profile/its_Vansh_Bhardwaj](https://codolio.com/profile/its_Vansh_Bhardwaj)

### Featured Project Repositories & Live Deployments

1. **YouTube Management Platform (Streamly)**: [GitHub](https://github.com/its-VanshB/Youtube_Management_Platform) · [Live Demo](https://youtubemanagementplatform-frontend.vercel.app/)
2. **Project Management Platform (ProjectFlow)**: [GitHub](https://github.com/its-VanshB/Project-Management-Platform-Backend) · [Live Demo](https://frontend-rho-indol-41.vercel.app/login)
3. **Dr. Akshay Bhardwaj – Physiotherapy Clinic Web Platform**: [GitHub](https://github.com/its-VanshB/Project-Dr-Akshay-Bhardwaj) · [Live Demo](https://dr-akshay-bhardwaj-eqvt7fksj-vanshbhardwaj170306-1945s-projects.vercel.app/)
