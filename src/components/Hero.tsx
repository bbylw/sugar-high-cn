import { playgroundExamples } from "../data/content";
import { CopyButton } from "./CopyButton";
import { LiveEditor } from "./LiveEditor";

const marqueeLanguages = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Rust",
  "Go",
  "GLSL",
  "Vue",
  "Svelte",
  "Zig",
  "Lua",
  "Elixir",
  "SQL",
  "Diff",
  "YAML",
  "Dockerfile",
  "GraphQL",
];

export function Hero() {
  return (
    <>
      <section className="hero shell" id="top" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow reveal">SUGAR HIGH / SYNTAX HIGHLIGHTER</p>
          <h1 id="hero-title" className="reveal">
            语法高亮，
            <br />
            <span className="hero__sweet">甜</span>而不腻。
          </h1>
          <p className="hero__lede reveal">
            轻量、零依赖的语法高亮器。33 种语言，返回 HTML，不碰 DOM。
            <br className="desktop-break" />
            给编辑器、文档、Agent 输出与流式界面，加一点刚刚好的糖。
          </p>

          <div className="hero__actions reveal">
            <div className="hero__command">
              <span className="hero__prompt" aria-hidden="true">
                $
              </span>
              <code>pnpm add sugar-high</code>
              <CopyButton text="pnpm add sugar-high" label="复制" />
            </div>
            <a className="button button--ink" href="#playground">
              打开演示
            </a>
          </div>

          <dl className="hero__stats reveal">
            <div>
              <dt>依赖</dt>
              <dd>0</dd>
            </div>
            <div>
              <dt>内置语言</dt>
              <dd>33</dd>
            </div>
            <div>
              <dt>Gzip 完整包</dt>
              <dd>
                12.9<span>KB</span>
              </dd>
            </div>
            <div>
              <dt>返回</dt>
              <dd className="hero__stat-word">HTML</dd>
            </div>
          </dl>
        </div>

        <div className="hero__stage reveal">
          <div className="packet-label" aria-hidden="true">
            <span>SUGAR HIGH</span>
            <span>NET WT. 12.9 KB</span>
            <span>ZERO DEPENDENCY</span>
          </div>
          <LiveEditor examples={playgroundExamples.slice(0, 4)} compact />
          <div className="hero__note">
            <span className="hero__note-mark" aria-hidden="true">
              ✳
            </span>
            <p>
              这不是截图。上方每一行颜色，都由 <b>sugar-high</b> 在你的浏览器里实时生成。
            </p>
          </div>
        </div>
      </section>

      <div className="language-marquee" aria-hidden="true">
        <div className="language-marquee__track">
          {[...marqueeLanguages, ...marqueeLanguages].map((language, index) => (
            <span key={`${language}-${index}`}>
              {language}
              <i>✳</i>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
