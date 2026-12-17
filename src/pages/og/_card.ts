/**
 * 站点的社交分享卡片：构建时生成的 1200 × 630 PNG。
 * 深色底 + Freepi 蓝色 π 标记 + 页面所属分组与标题。
 * `og/[...slug].ts` 为每个页面生成一张，`og.png.ts` 生成站点卡片。
 *
 * 汉字字形来自 NotoSansSC（随仓库放在 _fonts/），Inter 负责拉丁字符与数字。
 * 下划线开头的文件不会被 Astro 当作路由。
 */
import { createCardRenderer, type CardNode, type CardTypography } from "@cloudflare/nimbus-docs/og";
import { root } from "astro:config/server";

import { logo } from "@/components/logo";

const FOREGROUND = "#F5F5F7";
const MUTED = "#9BA3B4";
const ACCENT = "#3B82F6";
const BORDER = "#23232D";
const BACKGROUND = "#0B0B10";

const WIDTH = 1200;
const HEIGHT = 630;
const LEFT = 80;
const COLUMN = WIDTH - LEFT - 200;

const FONT_STACK = "Inter, Noto Sans SC";

const TITLE: CardTypography = {
  fontFamily: FONT_STACK,
  fontWeight: 500,
  letterSpacing: "-0.02em",
  lineHeight: 1.2,
  color: FOREGROUND,
};
const SECTION: CardTypography = {
  fontFamily: FONT_STACK,
  fontWeight: 400,
  lineHeight: 1.2,
  color: MUTED,
};

// 字体放在本文件旁边，而不是 public/，因此不会随站点发布。
const font = (file: string) => new URL(`src/pages/og/_fonts/${file}`, root);
const renderer = await createCardRenderer({
  width: WIDTH,
  height: HEIGHT,
  fonts: [
    { name: "Inter", source: font("Inter-Regular.ttf"), weight: 400 },
    { name: "Inter", source: font("Inter-Medium.ttf"), weight: 500 },
    { name: "Noto Sans SC", source: font("NotoSansSC-Regular.otf"), weight: 400 },
    { name: "Noto Sans SC", source: font("NotoSansSC-Medium.otf"), weight: 500 },
  ],
  emoji: "strip",
});

type Style = Record<string, string | number>;
const el = (
  type: string,
  style: Style,
  children?: CardNode | (CardNode | undefined)[] | string,
): CardNode => ({
  type,
  props: { style, children },
});

const Logo = (height: number): CardNode => ({
  type: "svg",
  props: {
    width: Math.round((height * logo.width) / logo.height),
    height,
    viewBox: `0 0 ${logo.width} ${logo.height}`,
    children: logo.paths.map((d) => ({ type: "path", props: { d, fill: ACCENT } })),
  },
});

async function card({
  section,
  title,
  sizes,
}: {
  section?: string;
  title: string;
  sizes: number[];
}): Promise<CardNode> {
  const heading = await renderer.fit(title, { width: COLUMN, sizes, lines: 3, style: TITLE });
  const label = section
    ? await renderer.fit(section, { width: COLUMN, sizes: [26], lines: 1, style: SECTION })
    : undefined;
  return el("div", { width: WIDTH, height: HEIGHT, display: "flex", position: "relative", background: BACKGROUND }, [
    // 背景光晕
    el("div", {
      position: "absolute",
      right: -160,
      top: -220,
      width: 640,
      height: 640,
      borderRadius: 320,
      background: "rgba(59,130,246,0.22)",
    }),
    el("div", {
      position: "absolute",
      right: 180,
      bottom: -260,
      width: 480,
      height: 480,
      borderRadius: 240,
      background: "rgba(245,160,60,0.12)",
    }),
    el("div", { position: "absolute", left: LEFT, top: 72, display: "flex" }, Logo(34)),
    el("div", {
      position: "absolute",
      left: LEFT + 68,
      top: 76,
      display: "flex",
      fontFamily: FONT_STACK,
      fontSize: 26,
      fontWeight: 500,
      color: FOREGROUND,
    }, "Freepi 文档"),
    el("div", {
      position: "absolute",
      left: LEFT,
      right: LEFT,
      top: 150,
      height: 0,
      borderTop: `1.5px solid ${BORDER}`,
    }),
    el("div", { position: "absolute", left: LEFT, top: 206, display: "flex", flexDirection: "column" }, [
      label && el("div", { display: "flex", marginBottom: 18 }, label.node),
      heading.node,
    ]),
  ]);
}

/** 单个页面的卡片。 */
export const renderPageCard = async (input: { section?: string; title: string }) =>
  renderer.png(await card({ ...input, sizes: [64, 56, 50, 44] }));

/** 站点卡片：使用站点描述，没有描述时使用标题。 */
export const renderSiteCard = async (input: { title: string }) =>
  renderer.png(await card({ ...input, sizes: [60, 52, 46, 40, 36] }));
