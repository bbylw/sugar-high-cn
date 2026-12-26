# Sugar High

[![版本][npm-version-badge]][npm]
[![下载量][npm-downloads-badge]][npm]

轻量、零依赖的语法高亮库，面向 JavaScript、主流编程语言，以及编码智能体（coding agents）常生成的各类格式。可在浏览器和 JavaScript 运行时中运行，返回 HTML 且无需依赖 DOM。

![Sugar High 预览图](https://raw.githubusercontent.com/huozhi/sugar-high/main/apps/site/app/opengraph-image.png)

## 安装

```sh
npm install sugar-high
```

## 智能体技能

通过 Skills CLI 为 AI 编码智能体安装 Sugar High 指南：

```sh
npx skills add huozhi/sugar-high --skill sugar-high
```

## 高亮代码

```js
import { highlight } from 'sugar-high'

const html = highlight('const ready = true')
```

默认支持 JavaScript（含 JSX）。如需指定其他内置语言，传入其规范名称即可：

```js
highlight('print("hi")', { lang: 'python' })
highlight('{"ready": true}', { lang: 'json' })
highlight('+ added', { lang: 'diff' })
```

`lang` 选项有类型约束，只接受规范名称。

## 进阶：规范化扩展名与别名

当语言已明确时，无需使用 `lang()`。仅当输入来自文件扩展名、Markdown 围栏（fence）或其他集成时，才需要它。它会把别名转换为 `highlight` 所期望的规范名称：

```js
import { lang } from 'sugar-high/lang'

lang('py')    // 'python'
lang('bash')  // 'shell'
lang('jsonc') // 'json'
lang('.yml')  // 'yaml'
```

如果已经拿到规范名称，直接传入即可，无需调用 `lang()`。

完整的映射与规范化行为，请参阅 [API 参考](https://github.com/huozhi/sugar-high/blob/main/docs/API.md#lang-mapping)。

## 内置语言

`javascript`、`typescript`、`css`、`python`、`c`、`go`、`glsl`、`java`、`rust`、`json`、`diff`、`shell`、`cpp`、`csharp`、`sql`、`html`、`vue`、`svelte`、`yaml`、`markdown`、`plaintext`、`ruby`、`kotlin`、`swift`、`php`、`toml`、`powershell`、`dockerfile`、`graphql`、`hcl`、`zig`、`lua`、`elixir`。

相关方言共用同一套实现：JavaScript 包含 JSX，TypeScript 包含 TSX，JSON 包含 JSONC 注释，Shell 包含 sh/Bash/Zsh，HTML 目前为 Vue 与 Svelte 提供基础高亮，HCL 包含 Terraform。

## 可组合的核心

使用 `sugar-high/core` 可将可配置的语法解析与 HTML 渲染分离。它不包含内置语言注册表：

```js
import { parse, render } from 'sugar-high/core'

const parsed = parse('select * from users', {
  keywords: new Set(['select', 'from', 'where']),
})

const html = render(parsed, {
  cx: { keyword: 'font-bold' },
})
```

如果在意包体积，且只需要少数内置语言，可以直接导入它们的配置，而不是从 `sugar-high` 或 `sugar-high/lang` 加载完整注册表：

```js
import { parse, render } from 'sugar-high/core'
import * as css from 'sugar-high/lang/css'
import * as python from 'sugar-high/lang/python'

const languages = { css, python }

const highlight = (code, language) =>
  render(parse(code, languages[language]))
```

需要内置语言与一步到位的 `highlight()` 时，请使用默认的 `sugar-high` 导出。

若要为项目专用的 GLSL 类型做扩展，可以先复制内置配置，再添加自己的类型集合：

```js
import { parse, render } from 'sugar-high/core'
import * as glsl from 'sugar-high/lang/glsl'

const shader = {
  ...glsl,
  typeKeywords: new Set([...glsl.typeKeywords, 'myVector']),
}

render(parse('myVector color;', shader))
```

## 自定义 Token

使用 `cx` 传入类映射。它兼容工具类 CSS、CSS Modules 与全局样式，同时保留 Sugar High 的语义化 token 类。

```js
highlight(source, {
  lang: 'typescript',
  cx: {
    keyword: 'font-bold',
    comment: 'italic opacity-60',
  },
})
```

使用 `mark(token)` 可为 token 添加条件类名、内联样式或自定义属性。它会直接修改 token，且不返回任何值：

```js
highlight(source, {
  mark(token) {
    if (token.type === 'comment' && token.value.includes('TODO')) {
      token.className += ' text-orange-500'
      token.properties['data-todo'] = true
    }
  },
})
```

`cx` 在 `mark` 之前执行，因此 `mark` 接收到的是已经组合好的类名。

## 高亮行

使用 `markLine` 自定义生成的每一行。其索引从 0 开始：

```js
highlight(source, {
  markLine(line) {
    if (line.index === 1) {
      line.className += ' sh__line--highlighted'
    }
  },
})
```

用 CSS 为该类编写样式即可。React 包还提供以 1 为起始索引的 `highlightLines={[1, [4, 7]]}` 属性，而 Remark 插件则从围栏元数据中读取区间，例如 `{2,5-7}`。

## 样式

每一行都使用 `.sh__line`。Token 颜色通过 CSS 自定义属性（custom properties）控制，因此主题既可内嵌到你自己的样式表中，也可作用到任意祖先元素：

```css
.code {
  --sh-class: #2d5e9d;
  --sh-identifier: #354150;
  --sh-sign: #8996a3;
  --sh-property: #0550ae;
  --sh-entity: #249a97;
  --sh-jsxliterals: #6266d1;
  --sh-string: #00a99a;
  --sh-keyword: #f47067;
  --sh-comment: #a19595;
}
```

行可以用普通 CSS 来设置样式或添加行号：

```css
pre code {
  counter-reset: line;
}

.sh__line {
  display: block;
}

.sh__line::before {
  counter-increment: line;
  content: counter(line);
  margin-right: 1.5rem;
  color: #a4a4a4;
}

.sh__line:nth-child(5),
.sh__line--highlighted {
  background: #fff8c5;
}
```

## React

[`@sugar-high/react`](https://sugar-high.vercel.app/react) 提供带高亮的 `<Code />` 代码块，以及基于 textarea 叠加层的 `<Editor />`，两者作为独立、可组合的导出提供。

```tsx
import { Code, Editor } from '@sugar-high/react'

<Editor lang="typescript" value={source} onChange={setSource} />
<Code lang="typescript" lineNumbers>{source}</Code>
```

## Remark

[`@sugar-high/remark`](https://sugar-high.vercel.app/remark) 在处理 Markdown 的同时高亮围栏代码块。围栏别名通过同一套 `lang()` 映射进行规范化。

## API

包导出、完整语言映射、高亮选项以及更底层的函数，请参阅 [`docs/API.md`](https://github.com/huozhi/sugar-high/blob/main/docs/API.md)。从 v1 升级？请阅读
[v2 迁移指南](https://github.com/huozhi/sugar-high/blob/main/docs/MIGRATION.md)。

## 基准测试

Sugar High、PrismJS 与 highlight.js 高亮相同的生成 TypeScript 文件：

<!-- benchmark:start -->
2026-10-24 测量，环境为 Node v26.5.0、darwin arm64、Apple M4。

| TypeScript | Sugar High 2.6.3 | PrismJS 1.30.0 | highlight.js 11.12.0 |
| --- | ---: | ---: | ---: |
| 压缩后（KiB） | 12.11 | 14.58 | 29.49 |
| Gzip（KiB） | 5.16 | 5.50 | 11.18 |
| 11 KiB | 0.53 | 1.19 | 2.13 |
| 100 KiB | 5.68 | 14.63 | 23.06 |
| 500 KiB | 36.19 | 91.81 | 120.82 |

每个文件的中位耗时，单位为毫秒；越低越好。预热后计时 5 次。
体积为仅含 TypeScript 的浏览器包，使用 Bun 压缩；Gzip 使用第 9 级。不包含主题 CSS。
不包含加载与初始化时间。三个库都将相同的生成 TypeScript 高亮为 HTML，并使用显式语言；语法与 HTML 输出不同，这不衡量高亮质量或浏览器渲染速度。结果会随机器与工作负载变化。
<!-- benchmark:end -->

运行 `pnpm --filter sugar-high benchmark:large --write` 可刷新此表与[网站对比](https://sugar-high.vercel.app/#benchmarks)，二者使用同一次测量。方法和选项见[基准测试说明](https://github.com/huozhi/sugar-high/blob/main/docs/BENCHMARK.md)。

### 小解析器，刚好够用的上下文

没有上下文时，正则匹配可能误判 token。Sugar High 的小解析器会跟踪用于高亮的“宽松上下文”，比抽象语法树（AST）轻得多；它让 token 保持上下文，同时在正确性、包体积与速度之间取得平衡。

## 许可证

MIT

<!-- 定义 -->

[npm-version-badge]: https://img.shields.io/npm/v/sugar-high?style=flat&colorA=000000&colorB=000000
[npm-downloads-badge]: https://img.shields.io/npm/dt/sugar-high.svg?style=flat&colorA=000000&colorB=000000

[npm]: https://www.npmjs.com/package/sugar-high