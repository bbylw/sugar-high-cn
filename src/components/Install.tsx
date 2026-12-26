import { featureSnippets, site } from "../data/content";
import { CodeBlock } from "./CodeBlock";
import { CopyButton } from "./CopyButton";
import { SectionHead } from "./SectionHead";

export function Install() {
  return (
    <section className="section shell" id="install" aria-labelledby="install-title">
      <SectionHead
        index="06"
        label="GET STARTED / 上手"
        title={
          <span id="install-title">
            三步，
            <br />
            开糖。
          </span>
        }
        description="不需要配置，不需要主题包。装上之后，先高亮一行 JavaScript，再慢慢加语言。"
        aside={
          <div className="section-note section-note--right">
            <span>01</span>
            <p>个 API，剩下的交给源码。</p>
          </div>
        }
      />

      <div className="install-grid">
        <div className="install-terminal">
          <div className="install-terminal__head">
            <span className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>terminal / new project</span>
          </div>
          <div className="install-terminal__body">
            <p>
              <span className="terminal-prompt">$</span> pnpm add sugar-high
            </p>
            <p className="terminal-muted">installing sugar-high@2.8.2</p>
            <p className="terminal-muted">done in 0.8s · 0 dependencies</p>
            <p>
              <span className="terminal-prompt">$</span> pnpm exec vp dev
            </p>
            <p className="terminal-cursor">
              <span className="terminal-cursor__block" aria-hidden="true" />
              ready at localhost:5173
            </p>
            <p>
              <span className="terminal-prompt">$</span> node highlight.mjs
            </p>
            <p className="terminal-output">
              &lt;span class=&quot;sh__keyword&quot;&gt;const&lt;/span&gt; ready = &lt;span
              class=&quot;sh__string&quot;&gt;true&lt;/span&gt;
            </p>
          </div>
          <div className="install-terminal__foot">
            <span>零依赖</span>
            <span>零配置</span>
            <span>MIT</span>
          </div>
        </div>

        <div className="install-steps">
          <div className="install-step">
            <span className="install-step__n">01</span>
            <div>
              <h3>安装</h3>
              <p>把 sugar-high 放进项目。没有 peer dependency，也没有运行时依赖。</p>
            </div>
          </div>
          <div className="install-step">
            <span className="install-step__n">02</span>
            <div>
              <h3>引入</h3>
              <p>
                从 <code>sugar-high</code> 取 <code>highlight</code>；只需要少数语言时，从{" "}
                <code>sugar-high/lang</code> 按需取配置。
              </p>
            </div>
          </div>
          <div className="install-step">
            <span className="install-step__n">03</span>
            <div>
              <h3>高亮</h3>
              <p>传入源码与语言，拿回 HTML。把这段 HTML 放进编辑器、文档或流式响应里即可。</p>
            </div>
          </div>
          <div className="install-command">
            <code>pnpm add sugar-high</code>
            <CopyButton text="pnpm add sugar-high" label="复制命令" />
          </div>
        </div>
      </div>

      <div className="quickstart-card">
        <div className="quickstart-card__copy">
          <p className="eyebrow">QUICKSTART / FIRST BITE</p>
          <h3>先来一颗最小的。</h3>
          <p>默认 JavaScript，包含 JSX。想要别的语言，再加一个规范名称。</p>
          <div className="quickstart-actions">
            <a
              className="button button--accent"
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              打开 GitHub
            </a>
            <a
              className="button button--ghost"
              href={site.docs}
              target="_blank"
              rel="noreferrer noopener"
            >
              阅读 API
            </a>
          </div>
        </div>
        <CodeBlock code={featureSnippets.basic} lang="javascript" file="first-bite.js" />
      </div>

      <div className="closing-cta">
        <p className="eyebrow">THE LAST SPOON</p>
        <h3>
          下一次渲染代码，
          <br />
          记得留一点甜。
        </h3>
        <div className="closing-cta__links">
          <a
            className="button button--ink"
            href={site.npm}
            target="_blank"
            rel="noreferrer noopener"
          >
            pnpm add sugar-high
          </a>
          <a className="text-link" href={site.migration} target="_blank" rel="noreferrer noopener">
            从 v1 升级
          </a>
        </div>
      </div>
    </section>
  );
}
