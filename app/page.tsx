import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Portfolio | Your Name",
  description:
    "Personal portfolio website showcasing projects, experience, and skills.",
  keywords: [
    "portfolio",
    "developer",
    "projects",
    "web development",
  ],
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

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" role="main">
        <section
          id="hero"
          className="section-padding"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            paddingTop: "6rem",
          }}
        >
          <div>
            <h1 style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "1rem", color: "var(--primary)" }}>
              Template Ready
            </h1>
            <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)", maxWidth: "600px" }}>
              This is a clean Next.js portfolio template. Start building your sections here.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
