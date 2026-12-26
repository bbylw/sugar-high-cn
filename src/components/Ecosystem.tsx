import { site } from "../data/content";
import { CodeBlock } from "./CodeBlock";
import { SectionHead } from "./SectionHead";

const reactCode = `import { Code, Editor } from '@sugar-high/react'

<Editor lang="typescript" value={source} onChange={setSource} />
<Code lang="typescript" lineNumbers>{source}</Code>`;

const remarkCode = `# README.md

\`\`\`ts {2,5-7}
const ready = true
\`\`\``;

export function Ecosystem() {
  return (
    <section className="section shell" id="ecosystem" aria-labelledby="ecosystem-title">
      <SectionHead
        index="04"
        label="ECOSYSTEM / 生态"
        title={
          <span id="ecosystem-title">
            不止一颗糖，
            <br />
            还有一整间厨房。
          </span>
        }
        description="核心保持轻巧，周边把高亮带进 React、Markdown，以及正在写代码的 Agent。"
        aside={
          <div className="section-note section-note--right">
            <span>03</span>
            <p>个入口，按你正在做的事情选择。</p>
          </div>
        }
      />

      <div className="ecosystem-grid">
        <article className="eco-card eco-card--react">
          <div className="eco-card__head">
            <span className="eco-card__badge">R</span>
            <span className="mono-label">REACT / COMPONENT</span>
          </div>
          <h3>@sugar-high/react</h3>
          <p>带高亮的 Code，以及 textarea 叠加层 Editor。两个导出，可以拆开用。</p>
          <CodeBlock code={reactCode} lang="typescript" file="app.tsx" />
          <a className="text-link" href={site.react} target="_blank" rel="noreferrer noopener">
            打开 React 演示
          </a>
        </article>

        <article className="eco-card eco-card--remark">
          <div className="eco-card__head">
            <span className="eco-card__badge">M</span>
            <span className="mono-label">MARKDOWN / PIPELINE</span>
          </div>
          <h3>@sugar-high/remark</h3>
          <p>处理 Markdown 时顺手上色。围栏别名走同一套映射，区间元数据直接驱动行高亮。</p>
          <CodeBlock code={remarkCode} lang="markdown" file="README.md" />
          <a className="text-link" href={site.remark} target="_blank" rel="noreferrer noopener">
            打开 Remark 演示
          </a>
        </article>

        <article className="eco-card eco-card--agent">
          <div className="eco-card__head">
            <span className="eco-card__badge">A</span>
            <span className="mono-label">AGENT / SKILL</span>
          </div>
          <div className="eco-card__agent-copy">
            <div>
              <h3>让 Agent 也学会用糖。</h3>
              <p>
                一条命令，把 Sugar High
                的使用指南装进编码智能体。它会在需要高亮代码时，自己找到正确的 API。
              </p>
            </div>
            <span className="agent-stamp" aria-hidden="true">
              AGENT
              <br />
              READY
            </span>
          </div>
          <div className="agent-command">
            <span aria-hidden="true">$</span>
            <code>npx skills add huozhi/sugar-high --skill sugar-high</code>
          </div>
          <p className="eco-card__foot">为支持 Skills 的编码智能体准备。</p>
        </article>
      </div>
    </section>
  );
}
