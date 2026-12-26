import { useState } from "react";
import { lang } from "sugar-high/lang";
import { playgroundExamples } from "../data/content";
import { LiveEditor } from "./LiveEditor";
import { SectionHead } from "./SectionHead";

const aliases = ["py", "bash", "jsonc", ".yml", "tsx", "docker"];

export function Playground() {
  const [alias, setAlias] = useState("py");
  const normalized = lang(alias) ?? "undefined";

  return (
    <section className="section shell" id="playground" aria-labelledby="playground-title">
      <SectionHead
        index="01"
        label="PLAYGROUND / 演示"
        title={
          <span id="playground-title">
            选一种语言，
            <br />
            尝一口。
          </span>
        }
        description="下面不是静态截图。切换标签、直接改代码，颜色会在你的浏览器里重新生成。"
        aside={
          <div className="section-note">
            <span>12</span>
            <p>个语言标签，共用同一套 `highlight()`。</p>
          </div>
        }
      />

      <div className="playground-grid">
        <LiveEditor examples={playgroundExamples} editorLabel="Sugar High 语言演示" />

        <aside className="alias-card" aria-labelledby="alias-title">
          <p className="eyebrow">ALIAS / NORMALIZE</p>
          <h3 id="alias-title">先认名字，再上菜。</h3>
          <p className="alias-card__copy">
            文件后缀、Markdown 围栏和集成插件送来的别名，都可以交给 `lang()` 归一化。
          </p>
          <div className="alias-card__chips" role="group" aria-label="选择别名">
            {aliases.map((item) => (
              <button
                key={item}
                type="button"
                className={`alias-chip ${item === alias ? "alias-chip--active" : ""}`}
                aria-pressed={item === alias}
                onClick={() => setAlias(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="alias-card__specimen" aria-hidden="true">
            <span>ALIAS TO CANONICAL</span>
            <strong>lang()</strong>
          </div>
          <div className="alias-card__output" aria-live="polite">
            <span>lang(</span>
            <b>'{alias}'</b>
            <span>)</span>
            <span className="alias-card__arrow" aria-hidden="true">
              /
            </span>
            <strong>'{normalized}'</strong>
          </div>
          <p className="alias-card__foot">规范化之后再交给 highlight，类型更稳。</p>
        </aside>
      </div>
    </section>
  );
}
