import { useState } from "react";
import { groupLabels, languages } from "../data/content";
import type { LanguageGroup } from "../data/content";
import { SectionHead } from "./SectionHead";

type Filter = "all" | LanguageGroup;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "web", label: groupLabels.web },
  { id: "system", label: groupLabels.system },
  { id: "script", label: groupLabels.script },
  { id: "data", label: groupLabels.data },
];

export function LanguageAtlas() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? languages : languages.filter((language) => language.group === filter);

  return (
    <section className="section shell" id="languages" aria-labelledby="languages-title">
      <SectionHead
        index="03"
        label="LANGUAGES / 语言图谱"
        title={
          <span id="languages-title">
            一张菜单，
            <br />
            三十三种口味。
          </span>
        }
        description="从 JavaScript 到 Elixir，从 GLSL 到 Dockerfile。扩展名和别名会先被归一化，再交给同一个高亮器。"
        aside={
          <div className="section-note section-note--right">
            <span>{String(languages.length).padStart(2, "0")}</span>
            <p>种内置语言，全部零配置可用。</p>
          </div>
        }
      />

      <div className="atlas">
        <div className="atlas__toolbar">
          <div className="filter-chips" role="group" aria-label="按类别筛选语言">
            {filters.map((item) => {
              const count =
                item.id === "all"
                  ? languages.length
                  : languages.filter((language) => language.group === item.id).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`filter-chip ${filter === item.id ? "filter-chip--active" : ""}`}
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                  <span>{String(count).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>
          <p className="atlas__count" aria-live="polite">
            显示 <b>{String(visible.length).padStart(2, "0")}</b> / {languages.length}
          </p>
        </div>

        <div className="atlas__head" aria-hidden="true">
          <span>语言</span>
          <span>扩展名</span>
          <span>别名 / 备注</span>
        </div>

        <ul className="atlas__grid">
          {visible.map((language) => {
            const index = languages.findIndex((item) => item.id === language.id) + 1;
            return (
              <li key={language.id} className="atlas__item">
                <span className="atlas__index">{String(index).padStart(2, "0")}</span>
                <span className="atlas__name">{language.label}</span>
                <span className="atlas__ext">.{language.extension}</span>
                <span className="atlas__meta">
                  {language.aliases.length > 0 ? language.aliases.join(" / ") : "—"}
                  {language.note && <em>{language.note}</em>}
                </span>
              </li>
            );
          })}
        </ul>
        {visible.length === 0 && <p className="atlas__empty">这一类暂时没有语言。</p>}
      </div>
    </section>
  );
}
