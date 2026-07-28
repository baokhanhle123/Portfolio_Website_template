"use client";

import React, { useState, useSyncExternalStore } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageToggle } from "@/components/ui";
import { NAV_LINKS, NAVBAR_CONFIG } from "@/constants";
import styles from "@/styles/Navbar.module.css";

/** Subscribe to window scroll. Declared at module scope so the reference is stable. */
function subscribeToScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

const getIsScrolled = () => window.scrollY > NAVBAR_CONFIG.SCROLL_THRESHOLD;

/** The server has no scroll position, so it always renders the un-scrolled navbar. */
const getIsScrolledOnServer = () => false;

export default function Navbar() {
  const { t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // `useSyncExternalStore` is the right tool for reading a browser API during
  // render: it gives React a server snapshot for SSR and subscribes for
  // updates, with no mount flag and no setState-inside-an-effect.
  const isScrolled = useSyncExternalStore(
    subscribeToScroll,
    getIsScrolled,
    getIsScrolledOnServer
  );

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - NAVBAR_CONFIG.NAVBAR_HEIGHT,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}
      aria-label="Main navigation"
    >
      <div className={styles.container}>
        <a
          href="#hero"
          className={styles.logo}
          onClick={(e) => handleNavClick(e, "#hero")}
          aria-label="Portfolio home"
        >
          <span className={styles.logoText}>Portfolio</span>
        </a>

        <div className={`${styles.navLinks} ${isMobileMenuOpen ? styles.mobileOpen : ""}`}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className={styles.navLink}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
        </div>

        <div className={styles.actions}>
          <LanguageToggle />
        </div>

        <button
          className={`${styles.mobileToggle} ${isMobileMenuOpen ? styles.open : ""}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-navigation" className={styles.mobileMenu} role="menu">
          {NAV_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className={styles.mobileLink}
              onClick={(e) => handleNavClick(e, link.href)}
              role="menuitem"
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
          <div className={styles.mobileActions}>
            <LanguageToggle />
          </div>
        </div>
      )}
    </nav>
  );
}
