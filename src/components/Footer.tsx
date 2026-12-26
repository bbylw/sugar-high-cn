import { site } from "../data/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-mark" aria-hidden="true">
            <span>SUGAR</span>
            <span>HIGH</span>
          </div>
          <div className="footer-note">
            <p>给代码的每一行，留一点甜。</p>
            <span>Zero dependency / Returns HTML / MIT</span>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-col footer-col--brand">
            <span className="mono-label">SUGAR HIGH / {site.version}</span>
            <p>轻量、零依赖的语法高亮器。33 种语言，返回 HTML 且无需 DOM。</p>
          </div>
          <div className="footer-col">
            <p className="footer-col__title">产品</p>
            <a href={site.github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
            <a href={site.npm} target="_blank" rel="noreferrer noopener">
              npm
            </a>
            <a href={site.docs} target="_blank" rel="noreferrer noopener">
              API 参考
            </a>
            <a href={site.migration} target="_blank" rel="noreferrer noopener">
              v2 迁移指南
            </a>
          </div>
          <div className="footer-col">
            <p className="footer-col__title">生态</p>
            <a href={site.react} target="_blank" rel="noreferrer noopener">
              @sugar-high/react
            </a>
            <a href={site.remark} target="_blank" rel="noreferrer noopener">
              @sugar-high/remark
            </a>
            <a
              href="https://www.npmjs.com/package/skills"
              target="_blank"
              rel="noreferrer noopener"
            >
              Agent skill
            </a>
            <a href={site.license} target="_blank" rel="noreferrer noopener">
              MIT License
            </a>
          </div>
          <div className="footer-col footer-col--languages">
            <p className="footer-col__title">语言</p>
            <p>
              JavaScript · TypeScript · Python · Rust · Go · GLSL · Vue · Svelte · Zig · Lua ·
              Elixir · SQL · YAML · Markdown · Dockerfile · GraphQL · 还有 17 种。
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 SUGAR HIGH · MIT LICENSE</span>
          <span>VITE+ / REACT 19 / TYPESCRIPT 7</span>
          <a href="#top">回到顶部</a>
        </div>
      </div>
    </footer>
  );
}
