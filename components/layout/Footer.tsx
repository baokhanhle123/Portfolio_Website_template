"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "@/styles/Footer.module.css";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoText}>Portfolio</span>
          </div>
        </div>

        <div className={styles.links}>
          <h4>{String(t("footer.links.title"))}</h4>
          <a href="#hero">{String(t("footer.links.home"))}</a>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>{String(t("footer.copyright"))}</p>
      </div>
    </footer>
  );
}
