import { featureSnippets, languages } from "../data/content";
import { CodeBlock } from "./CodeBlock";
import { SectionHead } from "./SectionHead";

const featureLanguageNames = languages.slice(0, 10).map((language) => language.label);

export function FeatureGrid() {
  return (
    <section className="section shell" id="capabilities" aria-labelledby="capabilities-title">
      <SectionHead
        index="02"
        label="CAPABILITIES / 能力"
        title={
          <span id="capabilities-title">
            小小一颗，
            <br />
            六种能力。
          </span>
        }
        description="从解析到渲染都保持轻巧。每一张卡片里的代码，仍然由 Sugar High 现场处理。"
        aside={
          <div className="section-note section-note--right">
            <span>01</span>
            <p>一个 API，覆盖从源码到 HTML 的整条路。</p>
          </div>
        }
      />

      <div className="feature-grid">
        <article className="feature-card feature-card--wide">
          <div className="feature-card__meta">
            <span>01</span>
            <span>ZERO / DOM-FREE</span>
          </div>
          <div className="feature-card__body">
            <p className="feature-card__glyph" aria-hidden="true">
              ∅
            </p>
            <div>
              <h3>零依赖，也不碰 DOM。</h3>
              <p>
                没有运行时依赖，不调用 DOM API。浏览器、Node、边缘函数都能跑，直接返回一段 HTML
                字符串。
              </p>
            </div>
          </div>
          <CodeBlock code={featureSnippets.basic} lang="javascript" file="hello.js" />
        </article>

        <article className="feature-card feature-card--languages">
          <div className="feature-card__meta">
            <span>02</span>
            <span>LANGUAGES / 33</span>
          </div>
          <h3>33 种语言，开箱即用。</h3>
          <p>
            主流编程语言、Web 方言，以及 Agent 常吐出的配置、查询与补丁格式，都在同一套 API 里。
          </p>
          <div className="language-chip-row" aria-label="部分内置语言">
            {featureLanguageNames.map((name) => (
              <span key={name}>{name}</span>
            ))}
            <span className="language-chip-row__more">+23</span>
          </div>
          <p className="feature-card__micro">
            JavaScript 含 JSX · TypeScript 含 TSX · JSON 含 JSONC · Shell 含 Bash / Zsh · HCL 含
            Terraform
          </p>
        </article>

        <article className="feature-card feature-card--core">
          <div className="feature-card__meta">
            <span>03</span>
            <span>CORE / COMPOSABLE</span>
          </div>
          <h3>把解析和渲染拆开。</h3>
          <div className="flow-row" aria-label="parse 生成结构化结果，再由 render 输出 HTML">
            <span>source</span>
            <i>/</i>
            <span>parse</span>
            <i>/</i>
            <span>render</span>
            <i>/</i>
            <span>HTML</span>
          </div>
          <p>
            使用 <code>sugar-high/core</code>，可以只带上自己的
            keywords，把高亮接进任何渲染管线；内置语言注册表不会混进来。
          </p>
          <div className="core-ledger" aria-hidden="true">
            <div>
              <span>01 / input</span>
              <code>select * from users</code>
            </div>
            <div>
              <span>02 / parse</span>
              <code>Token[]</code>
            </div>
            <div>
              <span>03 / render</span>
              <code>HTML string</code>
            </div>
          </div>
          <CodeBlock code={featureSnippets.core} lang="javascript" file="core.js" />
        </article>

        <article className="feature-card feature-card--mark">
          <div className="feature-card__meta">
            <span>04</span>
            <span>TOKEN / CONTROL</span>
          </div>
          <h3>连一颗 token 都不放过。</h3>
          <p>
            <code>cx</code> 负责类名映射，<code>mark()</code> 按条件改写
            token。类名、内联样式、任意属性，都能落在一颗 token 上。
          </p>
          <div className="todo-demo">
            <span className="todo-demo__label">mark(token)</span>
            <code>
              <span className="todo-demo__comment">// TODO: add a pinch of salt</span>
              <span className="todo-demo__tag">data-todo=&quot;true&quot;</span>
            </code>
          </div>
          <CodeBlock code={featureSnippets.mark} lang="javascript" file="mark.js" />
        </article>

        <article className="feature-card feature-card--lines">
          <div className="feature-card__meta">
            <span>05</span>
            <span>LINES / MARK</span>
          </div>
          <h3>一行，也可以被单独记住。</h3>
          <p>
            <code>markLine()</code> 从第 0 行开始改写；React 的 <code>highlightLines</code> 与
            Remark 的围栏区间都建立在它之上。
          </p>
          <CodeBlock
            code={featureSnippets.lines}
            lang="javascript"
            file="lines.js"
            lineNumbers
            highlightLine={1}
          />
        </article>

        <article className="feature-card feature-card--theme">
          <div className="feature-card__meta">
            <span>06</span>
            <span>THEME / CSS VARS</span>
          </div>
          <h3>主题，只是一组变量。</h3>
          <p>
            九个语义化 CSS
            自定义属性，就能换一套口味。可以嵌进自己的样式表，也可以只作用于任意祖先元素。
          </p>
          <div className="swatch-row" aria-label="暖色代码主题色板">
            <span style={{ background: "var(--sh-keyword)" }} />
            <span style={{ background: "var(--sh-string)" }} />
            <span style={{ background: "var(--sh-class)" }} />
            <span style={{ background: "var(--sh-property)" }} />
            <span style={{ background: "var(--sh-comment)" }} />
          </div>
          <CodeBlock code={featureSnippets.theme} lang="css" file="theme.css" />
        </article>
      </div>
    </section>
  );
}
