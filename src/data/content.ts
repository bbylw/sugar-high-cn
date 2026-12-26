import type { LanguageName } from "sugar-high";

export const site = {
  name: "Sugar High",
  version: "2.8.2",
  github: "https://github.com/huozhi/sugar-high",
  npm: "https://www.npmjs.com/package/sugar-high",
  docs: "https://github.com/huozhi/sugar-high/blob/main/docs/API.md",
  migration: "https://github.com/huozhi/sugar-high/blob/main/docs/MIGRATION.md",
  benchmarks: "https://github.com/huozhi/sugar-high/blob/main/docs/BENCHMARK.md",
  react: "https://github.com/huozhi/sugar-high/tree/main/packages/react",
  remark: "https://github.com/huozhi/sugar-high/tree/main/packages/remark",
  license: "https://opensource.org/license/mit/",
};

export type LanguageGroup = "web" | "system" | "script" | "data";

export type LanguageEntry = {
  id: LanguageName;
  label: string;
  extension: string;
  aliases: string[];
  group: LanguageGroup;
  note?: string;
};

export const groupLabels: Record<LanguageGroup, string> = {
  web: "Web",
  system: "系统",
  script: "脚本",
  data: "数据与格式",
};

export const languages: LanguageEntry[] = [
  {
    id: "javascript",
    label: "JavaScript",
    extension: "js",
    aliases: ["js", "jsx", "node"],
    group: "web",
    note: "含 JSX",
  },
  {
    id: "typescript",
    label: "TypeScript",
    extension: "ts",
    aliases: ["ts", "tsx"],
    group: "web",
    note: "含 TSX",
  },
  {
    id: "css",
    label: "CSS",
    extension: "css",
    aliases: ["scss"],
    group: "web",
  },
  {
    id: "python",
    label: "Python",
    extension: "py",
    aliases: ["python3"],
    group: "script",
  },
  {
    id: "c",
    label: "C",
    extension: "c",
    aliases: [],
    group: "system",
  },
  {
    id: "go",
    label: "Go",
    extension: "go",
    aliases: ["golang"],
    group: "system",
  },
  {
    id: "glsl",
    label: "GLSL",
    extension: "glsl",
    aliases: ["vert", "frag", "geom"],
    group: "system",
    note: "可扩展自定义类型",
  },
  {
    id: "java",
    label: "Java",
    extension: "java",
    aliases: [],
    group: "system",
  },
  {
    id: "rust",
    label: "Rust",
    extension: "rs",
    aliases: [],
    group: "system",
  },
  {
    id: "json",
    label: "JSON",
    extension: "json",
    aliases: ["jsonc"],
    group: "data",
    note: "含 JSONC 注释",
  },
  {
    id: "diff",
    label: "Diff",
    extension: "diff",
    aliases: ["patch"],
    group: "data",
  },
  {
    id: "shell",
    label: "Shell",
    extension: "sh",
    aliases: ["bash", "zsh"],
    group: "script",
    note: "sh / Bash / Zsh",
  },
  {
    id: "cpp",
    label: "C++",
    extension: "cpp",
    aliases: ["c++", "cc", "cxx"],
    group: "system",
  },
  {
    id: "csharp",
    label: "C#",
    extension: "cs",
    aliases: ["c#", "dotnet"],
    group: "system",
  },
  {
    id: "sql",
    label: "SQL",
    extension: "sql",
    aliases: [],
    group: "data",
  },
  {
    id: "html",
    label: "HTML",
    extension: "html",
    aliases: ["htm", "xml"],
    group: "web",
  },
  {
    id: "vue",
    label: "Vue",
    extension: "vue",
    aliases: [],
    group: "web",
    note: "SFC 基础高亮",
  },
  {
    id: "svelte",
    label: "Svelte",
    extension: "svelte",
    aliases: [],
    group: "web",
    note: "SFC 基础高亮",
  },
  {
    id: "yaml",
    label: "YAML",
    extension: "yaml",
    aliases: ["yml"],
    group: "data",
  },
  {
    id: "markdown",
    label: "Markdown",
    extension: "md",
    aliases: ["mdx"],
    group: "data",
  },
  {
    id: "plaintext",
    label: "Plain Text",
    extension: "txt",
    aliases: ["text", "plain"],
    group: "data",
    note: "无语法时的安全落点",
  },
  {
    id: "ruby",
    label: "Ruby",
    extension: "rb",
    aliases: [],
    group: "script",
  },
  {
    id: "kotlin",
    label: "Kotlin",
    extension: "kt",
    aliases: ["kts"],
    group: "system",
  },
  {
    id: "swift",
    label: "Swift",
    extension: "swift",
    aliases: [],
    group: "system",
  },
  {
    id: "php",
    label: "PHP",
    extension: "php",
    aliases: [],
    group: "script",
  },
  {
    id: "toml",
    label: "TOML",
    extension: "toml",
    aliases: [],
    group: "data",
  },
  {
    id: "powershell",
    label: "PowerShell",
    extension: "ps1",
    aliases: ["pwsh"],
    group: "script",
  },
  {
    id: "dockerfile",
    label: "Dockerfile",
    extension: "dockerfile",
    aliases: ["docker"],
    group: "data",
  },
  {
    id: "graphql",
    label: "GraphQL",
    extension: "graphql",
    aliases: ["gql"],
    group: "data",
  },
  {
    id: "hcl",
    label: "HCL",
    extension: "hcl",
    aliases: ["terraform", "tf"],
    group: "data",
    note: "含 Terraform",
  },
  {
    id: "zig",
    label: "Zig",
    extension: "zig",
    aliases: [],
    group: "system",
  },
  {
    id: "lua",
    label: "Lua",
    extension: "lua",
    aliases: [],
    group: "script",
  },
  {
    id: "elixir",
    label: "Elixir",
    extension: "ex",
    aliases: ["exs"],
    group: "script",
  },
];

export type PlaygroundExample = {
  id: string;
  label: string;
  file: string;
  lang: LanguageName;
  note: string;
  code: string;
};

export const playgroundExamples: PlaygroundExample[] = [
  {
    id: "typescript",
    label: "TypeScript",
    file: "editor.ts",
    lang: "typescript",
    note: "TSX 使用同一份配置",
    code: `import { highlight } from 'sugar-high'

type Recipe = {
  name: string
  sweetness: 1 | 2 | 3
  finish?: 'glaze' | 'caramel'
}

export function renderRecipe(recipe: Recipe): string {
  const source = JSON.stringify(recipe, null, 2)
  return highlight(source, { lang: 'json' })
}

const today: Recipe = {
  name: 'crème brûlée',
  sweetness: 2,
  finish: 'caramel',
}

// 每一行都只是字符串，不是 DOM
export const html = renderRecipe(today)`,
  },
  {
    id: "python",
    label: "Python",
    file: "caramel.py",
    lang: "python",
    note: "三引号与装饰器都能正确断句",
    code: `from dataclasses import dataclass, field
from typing import Literal

Flavor = Literal["amber", "syrup"]

@dataclass(slots=True)
class Caramel:
    temperature: int = 160
    flavor: Flavor = "amber"
    notes: list[str] = field(default_factory=list)

    def taste(self) -> str:
        """别停止搅拌，糖会在 165°C 之后迅速变苦。"""
        if self.temperature > 150:
            self.flavor = "amber"
        else:
            self.flavor = "syrup"
        return self.flavor

batch = Caramel(temperature=168)
print(batch.taste())`,
  },
  {
    id: "rust",
    label: "Rust",
    file: "batch.rs",
    lang: "rust",
    note: "生命周期与字符字面量",
    code: `use std::fmt;

#[derive(Debug)]
struct Batch<'a> {
    label: &'a str,
    temp: u16,
    caramelized: bool,
}

impl<'a> Batch<'a> {
    fn taste(&self) -> &'static str {
        match self.temp {
            150..=170 if self.caramelized => "amber",
            t if t > 170 => "bitter",
            _ => "syrup",
        }
    }
}

fn main() {
    let batch = Batch { label: "crème", temp: 164, caramelized: true };
    println!("{}: {}", batch.label, batch.taste());
}`,
  },
  {
    id: "go",
    label: "Go",
    file: "kitchen.go",
    lang: "go",
    note: "结构体、接口与 raw string",
    code: `package kitchen

import "fmt"

type Batch struct {
    Label string
    Temp  int
}

func (b Batch) Ready() bool {
    return b.Temp > 150 && b.Temp < 175
}

func (b Batch) String() string {
    state := "syrup"
    if b.Ready() {
        state = "amber"
    }
    return fmt.Sprintf("%s: %s", b.Label, state)
}

func main() {
    fmt.Println(Batch{Label: "crème", Temp: 164})
}`,
  },
  {
    id: "css",
    label: "CSS",
    file: "theme.css",
    lang: "css",
    note: "连字符属性保持完整",
    code: `:root {
  --sh-keyword: #d9542b;
  --sh-string: #8a8f4a;
  --sh-comment: #8b806d;
  --sh-property: #b06d3b;
}

.code {
  background: #15120d;
  color: var(--sh-identifier);
  font-family: "JetBrains Mono", monospace;
}

.sh__line::before {
  counter-increment: line;
  content: counter(line);
  color: var(--sh-comment);
  user-select: none;
}

.code .sh__line--highlighted {
  background: color-mix(in srgb, var(--sh-keyword) 18%, transparent);
}`,
  },
  {
    id: "sql",
    label: "SQL",
    file: "recipes.sql",
    lang: "sql",
    note: "大小写不敏感的查询",
    code: `with caramel as (
  select name, sweetness, cooked_at
  from recipes
  where contains(name, 'caramel')
    and sweetness < 3
)
select
  name,
  case
    when sweetness = 1 then 'syrup'
    when sweetness = 2 then 'amber'
    else 'brûlée'
  end as finish,
  cooked_at
from caramel
order by sweetness desc, name asc;`,
  },
  {
    id: "shell",
    label: "Shell",
    file: "serve.sh",
    lang: "shell",
    note: "变量、管道与注释",
    code: `#!/usr/bin/env bash
set -euo pipefail

FLAVOR="$1"
if [[ -z "$FLAVOR" ]]; then
  FLAVOR="caramel"
fi

if [[ ! -d node_modules ]]; then
  pnpm install --frozen-lockfile
fi

case "$FLAVOR" in
  caramel|amber)
    echo "sweet at http://localhost:5173"
    pnpm exec vp dev --port 5173
    ;;
  *)
    echo "unknown flavor: $FLAVOR" >&2
    exit 1
    ;;
esac`,
  },
  {
    id: "json",
    label: "JSON",
    file: "package.json",
    lang: "json",
    note: "JSONC 注释不会吞掉后续行",
    code: `{
  "name": "sugar-high",
  "version": "2.8.2",
  "type": "module",
  "exports": {
    ".": "./lib/index.js",
    "./core": "./lib/core.js",
    "./lang/*": "./lib/lang/*.js"
  },
  "keywords": [
    "syntax",
    "highlight",
    "zero-dependency"
  ],
  "languages": 33,
  "dependencies": {},
  "scripts": {
    "build": "echo 'zero build'",
    "test": "vitest run"
  }
}`,
  },
  {
    id: "yaml",
    label: "YAML",
    file: "workflow.yml",
    lang: "yaml",
    note: "连字符键名也是属性",
    code: `name: sugar-high
on:
  push:
    branches: [main]
  pull_request:
jobs:
  build:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node: [26]
    steps:
      - uses: actions/checkout@v5
      - uses: pnpm/action-setup@v4
      - run: pnpm install --frozen-lockfile
      - run: pnpm run build
      - run: pnpm run check`,
  },
  {
    id: "glsl",
    label: "GLSL",
    file: "sugar.frag",
    lang: "glsl",
    note: "可复制配置扩展自定义类型",
    code: `precision highp float;

uniform vec2 resolution;
uniform float time;
uniform vec3 sugar;

float caramel(float x) {
  return smoothstep(0.15, 0.85, x);
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  float wave = sin(uv.x * 6.283 + time) * 0.5 + 0.5;
  vec3 color = mix(sugar, vec3(0.85, 0.33, 0.17), caramel(wave));
  gl_FragColor = vec4(color * uv.y, 1.0);
}`,
  },
  {
    id: "vue",
    label: "Vue",
    file: "Batch.vue",
    lang: "vue",
    note: "使用 HTML 的基础高亮",
    code: `<script setup lang="ts">
import { computed, ref } from 'vue'

const sweetness = ref<1 | 2 | 3>(2)
const label = computed(() => {
  return sweetness.value === 3 ? 'brûlée' : 'caramel'
})
</script>

<template>
  <article class="batch">
    <p>Sugar level: {{ sweetness }}</p>
    <strong>{{ label }}</strong>
    <button type="button" @click="sweetness = 3">
      Caramelize
    </button>
  </article>
</template>`,
  },
  {
    id: "svelte",
    label: "Svelte",
    file: "Batch.svelte",
    lang: "svelte",
    note: "Vue 与 Svelte 共用 HTML 基础",
    code: `<script lang="ts">
  let sweetness: 1 | 2 | 3 = 2
  let label = $derived(sweetness === 3 ? 'brûlée' : 'caramel')

  function caramelize() {
    sweetness = 3
  }
</script>

<article class="batch">
  <p>Sugar level: {sweetness}</p>
  <strong>{label}</strong>
  <button type="button" onclick={caramelize}>
    Caramelize
  </button>
</article>`,
  },
];

export const featureSnippets = {
  install: `pnpm add sugar-high`,
  basic: `import { highlight } from 'sugar-high'

const html = highlight('const ready = true')`,
  core: `import { parse, render } from 'sugar-high/core'

const parsed = parse('select * from users', {
  keywords: new Set(['select', 'from', 'where']),
})

render(parsed, { cx: { keyword: 'font-bold' } })`,
  mark: `highlight(source, {
  mark(token) {
    if (token.type === 'comment' && token.value.includes('TODO')) {
      token.className += ' is-todo'
      token.properties['data-todo'] = true
    }
  },
})`,
  lines: `highlight(source, {
  markLine(line) {
    if (line.index === 1) {
      line.className += ' sh__line--highlighted'
    }
  },
})`,
  theme: `.code {
  --sh-keyword: #d9542b;
  --sh-string: #8a8f4a;
  --sh-comment: #8b806d;
  --sh-property: #b06d3b;
}`,
  agent: `npx skills add huozhi/sugar-high --skill sugar-high`,
};

export const benchmarkSizes = ["11 KiB", "100 KiB", "500 KiB"] as const;
export type BenchmarkSize = (typeof benchmarkSizes)[number];

export const benchmarkData: Record<
  BenchmarkSize,
  { sugar: number; prism: number; highlight: number }
> = {
  "11 KiB": { sugar: 0.53, prism: 1.19, highlight: 2.13 },
  "100 KiB": { sugar: 5.68, prism: 14.63, highlight: 23.06 },
  "500 KiB": { sugar: 36.19, prism: 91.81, highlight: 120.82 },
};

export const bundleSizes = [
  { label: "压缩后", value: "34.7 KB", note: "完整注册表" },
  { label: "Gzip", value: "12.9 KB", note: "完整注册表" },
  { label: "依赖", value: "0", note: "零运行时依赖" },
];

export const benchmarkRows = [
  { label: "压缩后（KiB）", sugar: "12.11", prism: "14.58", highlight: "29.49" },
  { label: "Gzip（KiB）", sugar: "5.16", prism: "5.50", highlight: "11.18" },
  { label: "11 KiB", sugar: "0.53", prism: "1.19", highlight: "2.13" },
  { label: "100 KiB", sugar: "5.68", prism: "14.63", highlight: "23.06" },
  { label: "500 KiB", sugar: "36.19", prism: "91.81", highlight: "120.82" },
];
