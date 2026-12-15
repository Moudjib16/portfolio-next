"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmailButton({
  email,
  variant = "surface",
  className = "",
}: {
  email: string;
  variant?: "surface" | "deep";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Fallback for restricted clipboard contexts.
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
    }
  };

  const styles =
    variant === "deep"
      ? "border-on-deep/30 text-on-deep hover:border-tape hover:bg-on-deep/10"
      : "border-rule text-graphite hover:border-ink hover:text-ink bg-sheet";

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `Copied ${email}` : `Copy email address ${email}`}
      className={`inline-flex min-h-9 items-center gap-1.5 rounded-[2px] border px-2.5 font-mono text-meta transition-colors duration-200 ${styles} ${className}`}
    >
      {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
      <span aria-live="polite">{copied ? "copied" : "copy"}</span>
    </button>
  );
}
