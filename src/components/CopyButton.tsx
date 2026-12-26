import { useState } from "react";

type CopyButtonProps = {
  text: string;
  label?: string;
  className?: string;
};

export function CopyButton({ text, label = "复制", className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      ok = document.execCommand("copy");
      area.remove();
    }
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`copy-button ${className}`.trim()}
      aria-label={copied ? "已复制" : label}
    >
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <rect x="6.5" y="6.5" width="9" height="9" rx="1.5" />
        <path d="M13.5 6V4.8A1.3 1.3 0 0 0 12.2 3.5H4.8A1.3 1.3 0 0 0 3.5 4.8v7.4a1.3 1.3 0 0 0 1.3 1.3H6" />
      </svg>
      <span>{copied ? "已复制" : label}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "代码已复制到剪贴板" : ""}
      </span>
    </button>
  );
}
