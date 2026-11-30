"use client";

import { useEffect, useState } from "react";
import { Download, Figma, Terminal } from "lucide-react";
import { figmaUrl, packageFile, packageName } from "./catalog";
import CopyButton from "./CopyButton";
import styles from "./iconography.module.css";

const archivePath = "/iconography-assets/iconography-svgs.zip";
const packagePath = `/iconography-assets/${packageFile}`;

export default function HeroActions({ siteOrigin }: { siteOrigin: string }) {
  const [origin, setOrigin] = useState(siteOrigin);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const packageUrl = new URL(packagePath, origin).href;
  const install = `npm install ${packageUrl}`;
  const archiveUrl = new URL(archivePath, origin).href;
  const prompt = `Use Iconography for the icons needed in this project. Follow the project's existing component and styling conventions.

For React or Next.js, install it with:
${install}

Look up exact component names and icon keys in the ${packageName}/catalog JSON export. Keys use section/category/type/name.

For a known icon, import its component directly:
import { PlayCircleIcon } from "${packageName}/icons/PlayCircleIcon";
<PlayCircleIcon size={24} />

When the icon key comes from data, use the typed lookup:
import { Icon } from "${packageName}/icon";
<Icon name="ui/media/outline/play-circle" size={24} />

For plain SVGs, download ${archiveUrl} and use the files under iconography/<key>.svg. Keep the artwork credits when redistributing the SVGs. Give icon-only controls an accessible label.

If you cannot reach the download URL, ask me for the package archive or SVG ZIP.`;

  return (
    <>
      <div className={styles.heroActions}>
        <a href={archivePath} download><Download size={16} aria-hidden="true" /> Download SVGs</a>
        <a href={figmaUrl} target="_blank" rel="noreferrer"><Figma size={16} aria-hidden="true" /> Figma</a>
        <CopyButton value={prompt} label="Copy Agent prompt" text="Agent prompt" className={styles.heroPill} />
      </div>
      <div id="install" className={`${styles.installLine} font-mono`} role="group" aria-label="Install via npm">
        <Terminal size={15} aria-hidden="true" />
        <code title={install}>
          <span className={styles.installExecutable}>npm</span>{" "}
          <span className={styles.installVerb}>install</span>{" "}
          {packageUrl}
        </code>
        <CopyButton value={install} label="Copy npm install command" className={`${styles.iconButton} ${styles.installCopy}`} />
      </div>
    </>
  );
}
