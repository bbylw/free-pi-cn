import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import nimbus, {
  defineConfig as defineNimbusConfig,
} from "@cloudflare/nimbus-docs";
import { tableScroll } from "@cloudflare/nimbus-docs/markdown";

// 部署在 GitHub Pages（仓库 bbylw/free-pi-cn，自定义域名 https://freepi.nastu.net/）。
// site 与 base 必须写成字面量，Nimbus 才能在构建前静态校验；换域名时直接改这里。
const nimbusConfig = defineNimbusConfig({
  // 站点的正式访问地址（结尾不要带斜杠）。它决定 canonical、OG 绝对地址、
  // robots.txt、sitemap 与 /llms.txt 里的链接。
  site: "https://freepi.nastu.net",
  title: "Freepi 文档",
  description:
    "Freepi 是终端里的免费 AI 编程智能体：每日免费额度、终端广告支持、无需 API Key。这里是 Freepi 的文档与上手指南。",
  locale: "zh-CN",
  github: "https://github.com/dennisonbertram/free-pi-cli",
  socialImageAlt: "Freepi 文档预览图",
  sidebar: {
    items: [
      {
        label: "文档",
        icon: "ph:book-open",
        autogenerate: { directory: "docs" },
      },
    ],
  },
});

export default defineConfig({
  // nimbus:adapter
  output: "static",
  site: "https://freepi.nastu.net",
  base: "/",
  // Tailwind v4 via its Vite plugin.
  vite: {
    plugins: [tailwindcss()],
  },
  // Warm, low-saturation syntax themes that sit on the paper palette.
  markdown: {
    shikiConfig: {
      themes: { light: "kanagawa-lotus", dark: "vesper" },
    },
  },
  // Hover-prefetch link targets so navigations feel instant.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  integrations: [
    nimbus(nimbusConfig, {
      rules: {
        "nimbus/frontmatter-shape": "error",
        "nimbus/internal-link": "error",
        "nimbus/description-required": "warn",
      },
      markdown: {
        hastPlugins: [tableScroll()],
        features: { headingAttributes: true },
      },
    }),
  ],
});
