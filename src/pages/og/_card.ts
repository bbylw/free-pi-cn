/**
 * 站点的社交分享卡片：构建时生成的 1200 × 630 PNG。
 * Free Press 编辑风格：暖纸底 #F3EDE2 + 墨黑 #1B1713 + 朱砂 #B93B1D。
 * `og/[...slug].ts` 为每个页面生成一张，`og.png.ts` 生成站点卡片。
 *
 * 汉字字形来自 NotoSansSC（随仓库放在 _fonts/），Inter 负责拉丁字符与数字。
 * 下划线开头的文件不会被 Astro 当作路由。
 */
import { createCardRenderer, type CardNode, type CardTypography } from "@cloudflare/nimbus-docs/og";
import { root } from "astro:config/server";

import { logo } from "@/components/logo";

const FOREGROUND = "#1B1713";
const MUTED = "#62574A";
const SECTION_ACCENT = "#B93B1D";
const ACCENT = "#B93B1D";
const BORDER = "#D7CDBC";
const BACKGROUND = "#F3EDE2";
const SURFACE = "#FAF6ED";

const WIDTH = 1200;
const HEIGHT = 630;
const LEFT = 76;
const COLUMN = WIDTH - LEFT * 2;

const FONT_STACK = "Inter, Noto Sans SC";

const TITLE: CardTypography = {
	fontFamily: FONT_STACK,
	fontWeight: 500,
	letterSpacing: "-0.025em",
	lineHeight: 1.18,
	color: FOREGROUND,
};
const SECTION: CardTypography = {
	fontFamily: FONT_STACK,
	fontWeight: 500,
	lineHeight: 1.2,
	color: SECTION_ACCENT,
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
		children: logo.paths.map((d) => ({ type: "path", props: { d, fill: "#FAF6ED" } })),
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
		? await renderer.fit(section, { width: COLUMN, sizes: [24], lines: 1, style: SECTION })
		: undefined;

	return el(
		"div",
		{
			width: WIDTH,
			height: HEIGHT,
			display: "flex",
			flexDirection: "column",
			justifyContent: "space-between",
			position: "relative",
			background: BACKGROUND,
			border: `1px solid ${BORDER}`,
		},
		[
			// 顶端朱砂印刷线
			el("div", {
				position: "absolute",
				left: 0,
				top: 0,
				width: WIDTH,
				height: 8,
				background: ACCENT,
			}),

			el(
				"div",
				{
					display: "flex",
					flexDirection: "column",
					paddingTop: 64,
					paddingLeft: LEFT,
					paddingRight: LEFT,
				},
				[
					// 顶栏：品牌徽章 + 刊名 + 期号
					el(
						"div",
						{
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							paddingBottom: 28,
							borderBottom: `1px solid ${BORDER}`,
						},
						[
							el(
								"div",
								{ display: "flex", alignItems: "center" },
								[
									el(
										"div",
										{
											display: "flex",
											alignItems: "center",
											justifyContent: "center",
											width: 44,
											height: 44,
											borderRadius: 3,
											background: ACCENT,
											border: `1px solid ${FOREGROUND}`,
											marginRight: 16,
										},
										Logo(22),
									),
									el(
										"div",
										{
											display: "flex",
											fontFamily: FONT_STACK,
											fontSize: 26,
											fontWeight: 500,
											color: FOREGROUND,
											marginRight: 18,
										},
										"Freepi",
									),
									el(
										"div",
										{
											display: "flex",
											paddingLeft: 16,
											borderLeft: `1px solid ${BORDER}`,
											fontFamily: FONT_STACK,
											fontSize: 15,
											fontWeight: 500,
											letterSpacing: "0.14em",
											color: MUTED,
										},
										"FIELD MANUAL",
									),
								],
							),
							el(
								"div",
								{
									display: "flex",
									fontFamily: FONT_STACK,
									fontSize: 14,
									fontWeight: 500,
									letterSpacing: "0.14em",
									color: ACCENT,
								},
								"FREE PRESS · 2026",
							),
						],
					),

					// 主标题区
					el(
						"div",
						{
							display: "flex",
							flexDirection: "column",
							paddingTop: 40,
						},
						[
							label && el("div", { display: "flex", marginBottom: 16 }, label.node),
							heading.node,
						],
					),
				],
			),

			// 底部元信息栏
			el(
				"div",
				{
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					paddingLeft: LEFT,
					paddingRight: LEFT,
					paddingTop: 22,
					paddingBottom: 28,
					borderTop: `1px solid ${BORDER}`,
					background: SURFACE,
				},
				[
					el(
						"div",
						{
							display: "flex",
							fontFamily: FONT_STACK,
							fontSize: 20,
							fontWeight: 400,
							color: MUTED,
						},
						"freepi.nastu.net",
					),
					el(
						"div",
						{
							display: "flex",
							fontFamily: FONT_STACK,
							fontSize: 20,
							fontWeight: 500,
							color: FOREGROUND,
						},
						"npx -y free-pi-cli@latest",
					),
				],
			),
		],
	);
}

/** 单个页面的卡片。 */
export const renderPageCard = async (input: { section?: string; title: string }) =>
	renderer.png(await card({ ...input, sizes: [60, 52, 46, 40] }));

/** 站点卡片：使用站点描述，没有描述时使用标题。 */
export const renderSiteCard = async (input: { title: string }) =>
	renderer.png(await card({ ...input, sizes: [56, 48, 42, 36] }));
