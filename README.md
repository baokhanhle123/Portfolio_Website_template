# Portfolio Template

A clean, modern Next.js portfolio template with bilingual support (EN/VI), Tailwind CSS, scroll animations, and Playwright e2e testing. Ready to deploy on Vercel.

## ✨ Features

- ⚡ **Next.js 15** with App Router & Turbopack
- 🎨 **Tailwind CSS 3.4** + CSS Modules for styling
- 🌐 **Bilingual** (English / Vietnamese) via custom i18n context
- 🎬 **Scroll animations** with Intersection Observer
- 🧩 **Reusable UI components** — Button, SectionTitle, AnimatedSection, LanguageToggle
- ♿ **Accessible** — skip navigation, ARIA labels, semantic HTML
- 🧪 **Playwright e2e** testing with multi-browser & mobile support
- 🚀 **Vercel-ready** — zero-config deployment

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/portfolio-template.git
cd portfolio-template

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the template.

## 📁 Project Structure

```
app/                    # Next.js App Router pages
├── globals.css         # Global styles & CSS variables
├── layout.tsx          # Root layout with font & i18n provider
└── page.tsx            # Home page

components/
├── layout/             # Navbar, Footer
└── ui/                 # Reusable UI (Button, SectionTitle, AnimatedSection, LanguageToggle)

constants/              # Navigation config & constants
context/                # React contexts (LanguageContext)
locales/                # Translation files (en.json, vi.json)
styles/                 # CSS Modules
types/                  # TypeScript type definitions
utils/                  # Utility functions (cn, i18n helpers)
e2e/                    # Playwright e2e tests
```

## 🎨 Customization

### Brand Colors

Edit the color tokens in two files:

**`tailwind.config.ts`** — Tailwind utility classes:
```ts
primary: {
  DEFAULT: "#6366F1",  // Change to your brand color
  dark: "#4F46E5",
  light: "#818CF8",
},
```

**`app/globals.css`** — CSS custom properties (used by CSS Modules):
```css
:root {
  --primary: #6366F1;
  --primary-dark: #4F46E5;
  --primary-light: #818CF8;
}
```

### Adding Sections

1. Create a new component in `components/sections/YourSection.tsx`
2. Add a corresponding CSS Module in `styles/YourSection.module.css`
3. Import and render it in `app/page.tsx`
4. Use `<AnimatedSection>` for scroll-triggered animations:

```tsx
import { AnimatedSection } from "@/components/ui";

export default function YourSection() {
  return (
    <section id="your-section" className="section-padding">
      <AnimatedSection>
        <h2>Your Section Title</h2>
        <p>Your content here</p>
      </AnimatedSection>
    </section>
  );
}
```

### Translations

Edit `locales/en.json` and `locales/vi.json`, then use the `t()` function:

```tsx
const { t } = useLanguage();
return <p>{String(t("section.key"))}</p>;
```

## 🧪 Testing

```bash
# Run e2e tests
npx playwright test

# Run with UI
npx playwright test --ui

# Run specific browser
npx playwright test --project=chromium
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect your repo at [vercel.com](https://vercel.com)
3. Deploy with zero configuration

### Manual Build

```bash
npm run build   # Creates optimized production build
npm run start   # Serves the production build
```

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Build for production |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## 📄 License

[MIT](LICENSE)
