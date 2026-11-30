"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { displayName, iconImage, packageName, type CatalogIcon } from "./catalog";
import CopyButton from "./CopyButton";
import styles from "./iconography.module.css";

function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <div className={`${styles.codeBlock} font-mono`}>
      <pre><code>{code}</code></pre>
      <CopyButton value={code} label={label} className={styles.iconButton} />
    </div>
  );
}

const pageSize = 72;

export default function IconCatalog({ icons }: { icons: CatalogIcon[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [chosen, setChosen] = useState<CatalogIcon>();
  const [limit, setLimit] = useState(pageSize);
  const drawer = useRef<HTMLDialogElement>(null);
  const moreButton = useRef<HTMLButtonElement>(null);

  const categories = useMemo(() => [...new Set(icons.map(icon => icon.category))].sort(), [icons]);

  const found = useMemo(() => {
    const tokens = query.trim().toLowerCase().split(/[\s/-]+/).filter(Boolean);
    return icons.filter(icon =>
      (!category || icon.category === category) &&
      tokens.every(token => (icon.id + " " + icon.component.toLowerCase()).includes(token)));
  }, [category, icons, query]);

  useEffect(() => {
    const target = moreButton.current;
    if (!target || limit >= found.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      setLimit(previous => Math.min(previous + pageSize, found.length));
    }, { rootMargin: "0px 0px 240px 0px" });

    observer.observe(target);
    return () => observer.disconnect();
  }, [found.length, limit]);

  const direct = chosen ? `import { ${chosen.component} } from "${packageName}/icons/${chosen.component}";\n\n<${chosen.component} size={24} />` : "";
  const typed = chosen ? `import { Icon } from "${packageName}/icon";\n\n<Icon name="${chosen.id}" size={24} />` : "";

  function reset() {
    setQuery("");
    setCategory("");
    setLimit(pageSize);
  }

  function showIcon(icon: CatalogIcon) {
    const panel = drawer.current;
    if (!panel) return;

    setChosen(icon);
    panel.showModal();

    const gutterWidth = window.innerWidth - document.documentElement.offsetWidth;
    panel.style.setProperty("--scrollbar-gutter-width", `${gutterWidth}px`);
  }

  return (
    <>
      <div className={styles.catalogControls}>
        <label className={styles.search}>
          <Search size={18} aria-hidden="true" />
          <span className={styles.srOnly}>Search icons</span>
          <input type="search" value={query} placeholder="Search icons" onChange={event => {
            setQuery(event.target.value);
            setLimit(pageSize);
          }} />
        </label>
        <label className={styles.category}>
          <span className={styles.srOnly}>Category</span>
          <select value={category} onChange={event => {
            setCategory(event.target.value);
            setLimit(pageSize);
          }}>
            <option value="">All categories</option>
            {categories.map(value => <option key={value} value={value}>{displayName(value)}</option>)}
          </select>
          <ChevronDown className={styles.categoryChevron} size={15} aria-hidden="true" />
        </label>
      </div>
      <div>
        <p className={styles.srOnly} role="status">{found.length} {found.length === 1 ? "icon" : "icons"}</p>
        {found.length ? (
          <div className={styles.iconGrid} aria-label="Icon results">
            {found.slice(0, limit).map(icon => (
              <button key={icon.id} type="button" aria-haspopup="dialog" onClick={() => showIcon(icon)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={iconImage(icon)} alt="" width={28} height={28} />
                <span>{displayName(icon.name)}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className={styles.empty}><p>No matching icons.</p><button type="button" onClick={reset}>Clear filters</button></div>
        )}
        {found.length > limit && (
          <button ref={moreButton} className={styles.more} type="button" onClick={() => setLimit(previous => Math.min(previous + pageSize, found.length))}>Show more icons</button>
        )}
      </div>
      <dialog
        ref={drawer}
        className={styles.drawer}
        aria-labelledby="icon-details-title"
        onClick={event => {
          const panel = event.currentTarget;
          if (event.target === panel && event.clientX < panel.getBoundingClientRect().left) {
            panel.close();
          }
        }}
      >
        <div className={styles.drawerHeader}>
          {chosen && (
            <div className={styles.iconSummary}>
              <div className={styles.iconSpecimen}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={iconImage(chosen)} alt="" width={32} height={32} />
              </div>
              <div>
                <h2 id="icon-details-title">{displayName(chosen.name)}</h2>
                <code className={`${styles.key} font-mono`}>{chosen.id}</code>
              </div>
            </div>
          )}
          <button type="button" className={styles.iconButton} aria-label="Close icon details" onClick={() => drawer.current?.close()}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {chosen && (
          <>
            <div className={styles.example}><p>Direct import</p><CodeBlock key={direct} code={direct} label="Copy direct import" /></div>
            <div className={styles.example}><p>Typed lookup</p><CodeBlock key={typed} code={typed} label="Copy typed lookup" /></div>
          </>
        )}
      </dialog>
    </>
  );
}
