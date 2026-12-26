import { useMemo, useRef, useState } from "react";
import { highlight } from "sugar-high";
import type { PlaygroundExample } from "../data/content";
import { CopyButton } from "./CopyButton";

type LiveEditorProps = {
  examples: PlaygroundExample[];
  initialId?: string;
  compact?: boolean;
  editorLabel?: string;
};

export function LiveEditor({
  examples,
  initialId = examples[0]?.id,
  compact = false,
  editorLabel = "实时高亮编辑器",
}: LiveEditorProps) {
  const [selectedId, setSelectedId] = useState(initialId);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const highlightRef = useRef<HTMLPreElement>(null);
  const selected = examples.find((example) => example.id === selectedId) ?? examples[0];
  const value = drafts[selected.id] ?? selected.code;
  const html = useMemo(() => {
    try {
      return highlight(value, { lang: selected.lang }).replaceAll("\n", "");
    } catch {
      return value
        .split("\n")
        .map((line) => `<span class="sh__line">${escapeHtml(line) || " "}</span>`)
        .join("");
    }
  }, [selected.lang, value]);
  const lineCount = Math.max(1, value.split("\n").length);

  function selectExample(id: string) {
    setSelectedId(id);
  }

  function reset() {
    setDrafts((current) => {
      const next = { ...current };
      delete next[selected.id];
      return next;
    });
  }

  return (
    <div className={`live-editor ${compact ? "live-editor--compact" : ""}`.trim()}>
      <div className="live-editor__top">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="live-editor__title">sugar-high / {selected.file}</span>
        <span className="live-pill">
          <span className="live-pill__dot" aria-hidden="true" />
          LIVE · {selected.lang}
        </span>
      </div>

      <div className="live-editor__tabs" role="tablist" aria-label="选择演示语言">
        {examples.map((example) => (
          <button
            key={example.id}
            type="button"
            role="tab"
            aria-selected={example.id === selected.id}
            className="language-tab"
            onClick={() => selectExample(example.id)}
          >
            {example.label}
          </button>
        ))}
      </div>

      <div className="live-editor__body">
        <pre ref={highlightRef} className="editor-highlight" aria-hidden="true">
          <code dangerouslySetInnerHTML={{ __html: html }} />
        </pre>
        <textarea
          className="editor-input"
          value={value}
          onChange={(event) =>
            setDrafts((current) => ({ ...current, [selected.id]: event.target.value }))
          }
          onScroll={(event) => {
            if (!highlightRef.current) return;
            highlightRef.current.scrollTop = event.currentTarget.scrollTop;
            highlightRef.current.scrollLeft = event.currentTarget.scrollLeft;
          }}
          spellCheck={false}
          wrap="soft"
          aria-label={`${editorLabel}，当前语言 ${selected.label}`}
        />
        <span className="editor-corner" aria-hidden="true">
          {lineCount.toString().padStart(2, "0")} lines
        </span>
      </div>

      <div className="live-editor__foot">
        <p>
          {selected.note}
          <span className="live-editor__hint"> · 直接编辑上方代码</span>
        </p>
        <div className="live-editor__actions">
          <button type="button" className="text-button" onClick={reset}>
            重置
          </button>
          <CopyButton text={value} />
        </div>
      </div>
    </div>
  );
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
