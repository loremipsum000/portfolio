import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import IconCatalog from "./IconCatalog";
import HeroActions from "./HeroActions";
import IconographyTheme from "./IconographyTheme";
import icons from "./iconography.catalog.json";
import styles from "./iconography.module.css";

const canonical = "https://lorem-portfolio.com/iconography";
const title = "Iconography · Dardan Berisha";
const description = "An open-source icon library for Figma and React, with SVG downloads and typed components.";
const shareImage = "https://lorem-portfolio.com/iconography-assets/share.png";

export const metadata: Metadata = {
  title,
  description,
  alternates: {canonical},
  openGraph: {
    type: "website", url: canonical, title, description,
    images: [{url: shareImage, width: 1200, height: 630, alt: "Iconography glyphs shown in Light and Dark"}],
  },
  twitter: {card: "summary_large_image", title, description, images: [shareImage]},
};

export default function IconographyPage() {
  return (
    <IconographyTheme>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.backLink} aria-label="Back to portfolio"><ArrowLeft size={24} /></Link>
        </div>
      </header>

      <main className={styles.shell}>
        <section className={styles.hero} aria-labelledby="iconography-title">
          <h1 id="iconography-title">Iconography</h1>
          <p>{icons.length} open-source icons for Figma and React.</p>
          <HeroActions siteOrigin={new URL(canonical).origin} />
        </section>

        <section id="catalog" className={styles.section} aria-label="Icon catalog">
          <IconCatalog icons={icons} />
        </section>

        <footer className={`${styles.footer} font-mono`}>
          <a href="/iconography-assets/credits.txt">Credits</a>
        </footer>
      </main>
    </IconographyTheme>
  );
}
