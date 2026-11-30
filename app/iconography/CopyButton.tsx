"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./iconography.module.css";

export default function CopyButton({ value, label, text, className }: {
  value: string;
  label: string;
  text?: string;
  className: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button type="button" className={className} aria-label={label} onClick={copy}>
        {status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {text}
      </button>
      <span className={styles.srOnly} role="status">
        {status === "copied" ? "Copied to clipboard" : status === "failed" ? "Copy failed. Please try again." : ""}
      </span>
    </>
  );
}
