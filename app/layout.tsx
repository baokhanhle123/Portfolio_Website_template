import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Be_Vietnam_Pro } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { LANGUAGE_COOKIE, resolveLanguage } from "@/constants";
import { translate } from "@/utils";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  // Consumed by `--font-sans` in globals.css. Keep these two names in sync.
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  // Required for the relative OpenGraph/Twitter URLs below to resolve.
  // Set NEXT_PUBLIC_SITE_URL to your production domain before deploying.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Portfolio | Your Name",
  description:
    "Personal portfolio website showcasing projects, experience, and skills.",
  keywords: ["portfolio", "developer", "projects", "web development"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Portfolio | Your Name",
    description:
      "Personal portfolio website showcasing projects, experience, and skills.",
    type: "website",
    locale: "en_US",
    alternateLocale: "vi_VN",
    siteName: "Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | Your Name",
    description:
      "Personal portfolio website showcasing projects, experience, and skills.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Reading the cookie here is what makes `lang` correct in the very first
  // byte of HTML. It also opts this route into dynamic rendering.
  const cookieStore = await cookies();
  const language = resolveLanguage(cookieStore.get(LANGUAGE_COOKIE)?.value);

  return (
    // `data-scroll-behavior="smooth"` asks Next.js to suppress smooth scrolling
    // during route transitions; without it, Next 16 leaves `scroll-smooth`
    // applied and navigations animate instead of jumping.
    // The next/font variable class MUST be on <html>, not <body>. `--font-sans`
    // is declared at `:root` (by @theme) and references `--font-be-vietnam-pro`;
    // custom properties are substituted where they are *declared*, so if the
    // font variable only existed on <body>, `--font-sans` would resolve against
    // an undefined variable at :root, become guaranteed-invalid, and <body>
    // would inherit that invalid value instead of the font.
    <html
      lang={language}
      className={`${beVietnamPro.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased">
        {/* Skip navigation link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-primary focus:text-white focus:rounded-button focus:shadow-lg focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-primary"
        >
          {translate(language, "a11y.skipToContent")}
        </a>
        <LanguageProvider initialLanguage={language}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
