"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { THEME_RGB_VALUES } from "@/lib/constants";
import styles from "./iconography.module.css";

export default function IconographyTheme({ children }: { children: ReactNode }) {
  const [themeRgb, setThemeRgb] = useState(THEME_RGB_VALUES[0]);

  useEffect(() => {
    function syncTheme() {
      const index = Number.parseInt(localStorage.getItem("activeTheme") ?? "0", 10);
      setThemeRgb(THEME_RGB_VALUES[index] ?? THEME_RGB_VALUES[0]);
    }

    syncTheme();
    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  return (
    <div className={styles.page} style={{ "--theme-rgb": themeRgb } as CSSProperties}>
      {children}
    </div>
  );
}
