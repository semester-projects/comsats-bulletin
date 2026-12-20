"use client";

import { useState } from "react";
import { IconCheck, IconShare } from "@/components/Icons";

export default function ShareLinkButton({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      const url = `${window.location.origin}${path}`;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="btn-quiet"
      aria-live="polite"
    >
      {copied ? <IconCheck /> : <IconShare />}
      <span>{copied ? "Link copied" : "Copy link"}</span>
    </button>
  );
}
