import { useState } from "react";
import { benchmarkData, benchmarkRows, benchmarkSizes, bundleSizes, site } from "../data/content";
import type { BenchmarkSize } from "../data/content";
import { SectionHead } from "./SectionHead";

const engines = [
  { id: "sugar", label: "Sugar High", version: "2.6.3" },
  { id: "prism", label: "PrismJS", version: "1.30.0" },
  { id: "highlight", label: "highlight.js", version: "11.12.0" },
] as const;

export function Benchmarks() {
  const [size, setSize] = useState<BenchmarkSize>("100 KiB");
  const values = benchmarkData[size];
  const max = Math.max(values.sugar, values.prism, values.highlight);

  return (
    <section className="section section--night" id="benchmarks" aria-labelledby="benchmarks-title">
      <div className="shell">
        <SectionHead
          index="05"
          label="BENCHMARKS / 基准"
          title={
            <span id="benchmarks-title">
              快，
              <br />
              是另一种甜。
            </span>
          }
          description="同一组生成的 TypeScript 文件，三种高亮器，各自把源码变成 HTML。数字越小，入口越轻。"
          aside={
            <div className="section-note section-note--night">
              <span>0.53</span>
              <p>毫秒，高亮 11 KiB TypeScript 文件的中位耗时。</p>
            </div>
          }
        />

        <div className="benchmark-layout">
          <div className="benchmark-chart-card">
            <div className="benchmark-chart__head">
              <div>
                <p className="eyebrow">MEDIAN / MS PER FILE</p>
                <h3>同一份源码，三种速度。</h3>
              </div>
              <div className="size-switcher" role="group" aria-label="选择基准文件大小">
                {benchmarkSizes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={item === size ? "is-active" : ""}
                    aria-pressed={item === size}
                    onClick={() => setSize(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="bar-chart" aria-label={`${size} TypeScript 文件的中位高亮耗时`}>
              {engines.map((engine) => {
                const value = values[engine.id];
                return (
                  <div className="bar-row" key={engine.id}>
                    <div className="bar-row__label">
                      <span>{engine.label}</span>
                      <small>{engine.version}</small>
                    </div>
                    <div className="bar-row__track">
                      <span
                        className={`bar-row__bar bar-row__bar--${engine.id}`}
                        style={{ width: `${(value / max) * 100}%` }}
                      />
                    </div>
                    <strong className="bar-row__value">{value.toFixed(2)}</strong>
                  </div>
                );
              })}
            </div>
            <p className="benchmark-chart__note">
              每个文件的中位耗时，单位为毫秒；预热后计时 5 次。结果会随机器与工作负载变化。
            </p>
          </div>

          <div className="benchmark-side">
            <div className="bundle-card">
              <p className="eyebrow">PACKAGE / SIZE</p>
              <h3>整颗糖的重量</h3>
              <div className="bundle-grid">
                {bundleSizes.map((item) => (
                  <div key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                    <small>{item.note}</small>
                  </div>
                ))}
              </div>
            </div>
            <div className="benchmark-meta">
              <span>2026-10-24</span>
              <span>Node v26.5.0</span>
              <span>Apple M4</span>
            </div>
            <a
              className="text-link text-link--light"
              href={site.benchmarks}
              target="_blank"
              rel="noreferrer noopener"
            >
              阅读基准说明
            </a>
          </div>
        </div>

        <div className="benchmark-table-wrap">
          <table className="benchmark-table">
            <caption>TypeScript 浏览器包与中位高亮耗时</caption>
            <thead>
              <tr>
                <th scope="col">指标</th>
                {engines.map((engine) => (
                  <th key={engine.id} scope="col">
                    {engine.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {benchmarkRows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.sugar}</td>
                  <td>{row.prism}</td>
                  <td>{row.highlight}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="benchmark-table__note">
            表中包体积为仅含 TypeScript 的浏览器构建；右侧 34.7 KB / 12.9 KB
            是完整语言注册表的压缩与 Gzip 体积。
          </p>
        </div>
      </div>
    </section>
  );
}
