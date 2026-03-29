# Portfolio Template

A clean, minimal Next.js portfolio template with bilingual support (EN/VI), Tailwind CSS styling, CSS Modules, scroll animations, and Playwright e2e testing.

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router, Turbopack) |
| **Language** | TypeScript |
| **Styling** | CSS Modules + Tailwind CSS 3.4 |
| **i18n** | Custom React Context (EN/VI) |
| **Animations** | Intersection Observer + CSS transitions |
| **Utilities** | `clsx`, `tailwind-merge` |
| **Testing** | Playwright (e2e) |
| **Deploy** | Vercel |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint

# Run e2e tests
npx playwright test
```

## Project Structure

```
app/                    # Next.js App Router pages
components/
  layout/              # Navbar, Footer
  ui/                  # Reusable UI components (Button, SectionTitle, AnimatedSection, LanguageToggle)
context/               # React contexts (LanguageContext)
constants/             # Navigation and config constants
locales/               # Translation files (en.json, vi.json)
styles/                # CSS Modules
types/                 # TypeScript type definitions
utils/                 # Utility functions (cn, i18n helpers)
public/                # Static assets
e2e/                   # Playwright e2e tests
```

## Customization

### Brand Colors

Edit the color tokens in `tailwind.config.ts` and `app/globals.css`:

- `primary` — Main brand color (default: Indigo `#6366F1`)
- `secondary` — Accent color (default: Cyan `#06B6D4`)

### Translations

Edit `locales/en.json` and `locales/vi.json` to add your content. Use dot-notation keys with the `t()` function from `useLanguage()` hook:

```tsx
const { t } = useLanguage();
return <p>{String(t("section.key"))}</p>;
```

### Adding Sections

1. Create a new component in `components/sections/`
2. Add corresponding CSS Module in `styles/`
3. Import and add to `app/page.tsx`
4. Use `<AnimatedSection>` wrapper for scroll animations

## Deployment

This template is optimized for [Vercel](https://vercel.com). Connect your repository and deploy with zero configuration.
