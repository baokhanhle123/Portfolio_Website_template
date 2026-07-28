import { cookies } from "next/headers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { LANGUAGE_COOKIE, resolveLanguage } from "@/constants";
import { translate } from "@/utils";

export default async function Home() {
  // Server Components translate with `translate(language, key)`; Client
  // Components use the `t()` from `useLanguage()`. Both share one lookup, so
  // the server HTML and the hydrated UI always agree.
  const cookieStore = await cookies();
  const language = resolveLanguage(cookieStore.get(LANGUAGE_COOKIE)?.value);

  return (
    <>
      <Navbar />
      <main id="main-content">
        <section
          id="hero"
          className="flex min-h-screen flex-col items-center justify-center px-4 pt-24 pb-12 text-center md:px-8 md:pb-20"
        >
          <h1 className="mb-4 text-display-sm text-primary">
            {translate(language, "hero.title")}
          </h1>
          <p className="max-w-[600px] text-xl text-foreground-secondary">
            {translate(language, "hero.subtitle")}
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
