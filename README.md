# Freepi 文档站

Freepi 的官网与文档，基于 [Nimbus](https://nimbus-docs.com)（Cloudflare 的 Astro 文档框架）构建，使用 pnpm 管理依赖。

- **精美落地页** `/`：Hero、终端演示、特性 Bento、快速开始、模型、文档入口、定价、FAQ。固定深色主题，配色取自 Freepi 品牌（`#0B0B10` / `#3B82F6` / `#F5A03C` / `#7C6FD6`）。
- **文档** `/docs`：12 篇文档，从 `free-pi-cli` 的 README 与 `freepi.ai/docs` 整理翻译；带侧边栏、本页目录、分页、搜索（Pagefind）、明暗主题切换。
- **面向智能体**：每个页面都有 Markdown 版本（`<页面地址>/index.md`）、`/llms.txt`、`/llms-full.txt`、OG 卡片（Noto Sans SC）。

## 开发

需要 Node.js 22.15+ 与 pnpm。

```sh
pnpm install
pnpm dev          # 本地开发 http://localhost:4321
pnpm build        # 生产构建到 dist/
pnpm preview      # 预览构建结果（搜索索引在构建后可用）
pnpm typecheck    # astro check
pnpm lint:docs    # Nimbus 文档规则检查
pnpm exec nimbus-docs check   # 环境 / 结构 / 内容 / 类型检查
```

## 目录

```
astro.config.ts                    站点配置：标题、描述、locale、GitHub、侧边栏
src/pages/index.astro              落地页
src/components/landing/*.astro     落地页各区块（导航、Hero、特性、快速开始、模型、文档、定价、FAQ、页脚）
src/content/docs/docs/*.mdx        文档内容（文件路径即 URL）
src/components/logo.ts             Freepi π 标记（头部与 OG 卡片共用）
src/pages/og/_card.ts              社交分享卡片样式（深色 + Noto Sans SC）
src/pages/og/_fonts/               OG 卡片字体（Inter + NotoSansSC）
src/styles/globals.css             主题 token（品牌蓝、字体栈、圆角）与落地页动效
src/layouts/                        BaseLayout / DocsLayout（界面文案已本地化）
shots/                             构建后浏览器截图（本地验证用，不随站点发布）
```

## 修改指引

- **站点地址**：`astro.config.ts` 默认 `site: https://freepi.nastu.net`、`base: /`（GitHub Pages + 自定义域名）。写成字面量（Nimbus 需要静态校验），它会影响 canonical、OG 绝对地址、sitemap 与 `/llms.txt`；换域名或子路径时直接改这两个值。
- **文档**：在 `src/content/docs/docs/` 新增 `.mdx`，文件路径即 URL，侧边栏自动收录；`sidebar.order` 控制排序。
- **落地页**：编辑 `src/components/landing/` 下对应区块；颜色与动效 token 在 `src/styles/globals.css` 末尾。
- **界面文案**：搜索、分页、目录、复制按钮等界面文案位于 `src/components/ui/` 与 `src/layouts/`。
- **提交信息**：Git commit message 统一使用英文（如 `feat: ...`、`fix: ...`、`polish(ui): ...`）。

## 部署

推送到 `main` 后由 GitHub Actions（`.github/workflows/deploy.yml`，Node 26 + pnpm 12 + 最新版官方 Actions）自动构建并发布到 GitHub Pages，线上地址 <https://freepi.nastu.net/>（仓库 Pages 已绑定自定义域名，`public/CNAME` 同步声明）。

默认 `output: "static"`，`pnpm build` 后也可把 `dist/` 部署到任意静态托管；仓库另附 `wrangler.jsonc`（Cloudflare 静态资源）：`pnpm deploy`。

## 说明

内容依据 [free-pi-cli README](https://github.com/dennisonbertram/free-pi-cli/blob/main/README.md) 与 [freepi.ai/docs](https://freepi.ai/docs)（含 `llms.txt` / `.md` 版本）整理；价格、模型与额度可能随官方调整，请以官方页面为准。

## 现代 Web 实践

按 Modern Web Guidance 指南对全站做了现代化与可访问性优化：

- **对话框**：搜索与图片放大使用原生 `<dialog>`；搜索对话框带 `closedby="any"`（缺少原生 `closedBy` 的浏览器用 `dialog.client.ts` 渐进增强），关闭按钮改用 Invoker Commands（`commandfor` + `command="close"`，缺失时按需加载 `invokers-polyfill`）；弹窗滚动用 `overscroll-behavior: contain` 约束，不再锁死页面滚动。
- **滚动条**：标准 `scrollbar-color` + 仅在不支持时回退 `::-webkit-scrollbar`，滑块对比度 ≥ 3:1，并适配 `prefers-contrast: more`。
- **动效**：去除持续漂浮/闪烁装饰动画，只保留交互反馈过渡；遵循 `prefers-reduced-motion`。
- **颜色与主题**：`<meta name="color-scheme">`、落地页 `html:has(.landing-dark)` 固定深色主题；正文文字对比度 ≥ 4.5:1，按钮蓝色加深为 `#2563EB`；`forced-colors` 下保证渐变标题与描边可见。
- **排版**：标题 `text-wrap: balance`，段落 `text-wrap: pretty`。
- **性能**：首屏以下落地页区块使用 `content-visibility: auto` + 分断点估算的 `contain-intrinsic-size`；移除未使用的品牌图片；`_headers` 增加安全的静态资源响应头。
- **语义与无障碍**：每页唯一 `h1`、链接可访问名称与目标一致、搜索输入框补充 `aria-label`、复制按钮结果通过 `aria-live` 播报、触控目标不小于 24px。
