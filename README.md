# Portfolio Template

A clean, modern Next.js portfolio template with bilingual support (EN/VI), Tailwind CSS, scroll animations, and Playwright e2e testing. Ready to deploy on Vercel.

## ✨ Features

- ⚡ **Next.js 16** with App Router & Turbopack (default for dev *and* build)
- 🎨 **Tailwind CSS 4** — CSS-first `@theme` config + CSS Modules
- 🌐 **Bilingual** (English / Vietnamese), server-rendered from a cookie — correct `<html lang>` on the first byte, no flash of the wrong language
- 🎬 **Scroll animations** with Intersection Observer
- 🧩 **Reusable UI components** — Button, SectionTitle, AnimatedSection, LanguageToggle
- ♿ **Accessible** — skip navigation, ARIA labels, semantic HTML
- 🧪 **Playwright e2e** testing with multi-browser & mobile support
- 🚀 **Vercel-ready** — zero-config deployment

## 📋 Requirements

| | Minimum |
|---|---|
| Node.js | 20.9+ (required by Next.js 16) |
| Browsers | Chrome/Edge 111+, Safari 16.4+, Firefox 128+ |

The browser floor comes from Next.js 16 and Tailwind CSS 4. If you need to
support older browsers, stay on Tailwind 3.4 (`npm i -D tailwindcss@3`) and
restore a `tailwind.config.ts`.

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
├── globals.css         # Tailwind import + @theme design tokens
├── layout.tsx          # Root layout (Server Component): font, metadata, i18n
└── page.tsx            # Home page

components/
├── layout/             # Navbar, Footer
└── ui/                 # Reusable UI (Button, SectionTitle, AnimatedSection, LanguageToggle)

constants/              # Navigation config, i18n cookie constants
context/                # React contexts (LanguageContext)
locales/                # Translation files (en.json, vi.json)
styles/                 # CSS Modules
types/                  # TypeScript type definitions
utils/                  # Utility functions (cn, shared translate helpers)
e2e/                    # Playwright e2e tests
```

There is no `tailwind.config.ts` — Tailwind 4 is configured in CSS (see below),
and it detects your source files automatically.

## 🎨 Customization

### Brand Colors

Edit the `@theme` block in **`app/globals.css`** — that is the only place
colours are defined:

```css
@theme {
  --color-primary: #6366f1; /* Change to your brand color */
  --color-primary-dark: #4f46e5;
  --color-primary-light: #818cf8;
}
```

Each token does double duty. `--color-primary` gives you:

- **Tailwind utilities** in JSX — `bg-primary`, `text-primary`, `ring-primary/50`
- **A CSS custom property** for CSS Modules — `color: var(--color-primary)`

So a brand colour is written once and consumed everywhere. The same applies to
`--radius-*`, `--shadow-*`, `--text-*`, `--spacing-*` and `--animate-*`.

### Adding Sections

1. Create a new component in `components/sections/YourSection.tsx`
2. Optionally add a CSS Module in `styles/YourSection.module.css`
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

Edit `locales/en.json` and `locales/vi.json`. How you read a translation depends
on where you are — both paths share one lookup in `utils/i18n.ts`, so server and
client output can never drift apart.

**Client Components** (`"use client"`) use the hook:

```tsx
const { t, tList } = useLanguage();
return <p>{t("section.key")}</p>;
```

**Server Components** read the language from the cookie and translate directly:

```tsx
import { cookies } from "next/headers";
import { LANGUAGE_COOKIE, resolveLanguage } from "@/constants/i18n";
import { translate } from "@/utils";

export default async function Page() {
  const language = resolveLanguage((await cookies()).get(LANGUAGE_COOKIE)?.value);
  return <p>{translate(language, "section.key")}</p>;
}
```

`t()` returns a `string`. For list content, use `tList()` (or `translateList()`),
which returns `string[]`.

Switching language calls `router.refresh()` for you, so Server Component copy
updates in place alongside Client Component copy — no reload, no stale text.

> **Note on rendering:** because the root layout reads the language cookie, pages
> are server-rendered on demand rather than statically prerendered. That is the
> trade for a correct `<html lang>` and zero language flash. If you need static
> rendering, drop the cookie read and move to locale-prefixed routes.

## 🧪 Testing

```bash
# Run e2e tests
npx playwright test

# Run with UI
npx playwright test --ui

# Run specific browser
npx playwright test --project=chromium

# Use a different port if 3000 is taken
PORT=3177 npx playwright test
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect your repo at [vercel.com](https://vercel.com)
3. Deploy with zero configuration

Set `NEXT_PUBLIC_SITE_URL` to your production domain so OpenGraph and Twitter
card URLs resolve correctly (it falls back to `http://localhost:3000`).

### Manual Build

```bash
npm run build   # Creates optimized production build
npm run start   # Serves the production build
```

## 📜 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Build for production (Turbopack) |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## 📄 License

[MIT](LICENSE)
