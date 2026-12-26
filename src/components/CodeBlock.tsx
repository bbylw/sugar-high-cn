import { useMemo } from "react";
import { highlight } from "sugar-high";
import type { LanguageName, MarkLine } from "sugar-high";
import { CopyButton } from "./CopyButton";

type CodeBlockProps = {
  code: string;
  lang: LanguageName;
  file?: string;
  label?: string;
  lineNumbers?: boolean;
  highlightLine?: number;
  className?: string;
  maxHeight?: boolean;
};

export function CodeBlock({
  code,
  lang,
  file,
  label,
  lineNumbers = false,
  highlightLine,
  className = "",
  maxHeight = false,
}: CodeBlockProps) {
  const html = useMemo(() => {
    const markLine =
      highlightLine === undefined
        ? undefined
        : (line: MarkLine) => {
            if (line.index === highlightLine) {
              line.className += " sh__line--highlighted";
            }
          };
    return highlight(code, { lang, markLine }).replaceAll("\n", "");
  }, [code, highlightLine, lang]);

  return (
    <div
      className={`code-block ${lineNumbers ? "code-block--numbered" : ""} ${maxHeight ? "code-block--scroll" : ""} ${className}`.trim()}
    >
      {(file || label) && (
        <div className="code-block__head">
          <span className="code-block__file">{file ?? label}</span>
          <CopyButton text={code} />
        </div>
      )}
      <pre className="code-block__pre" aria-label={file ? `${file} 代码示例` : "代码示例"}>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
}
