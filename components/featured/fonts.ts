import {
  Plus_Jakarta_Sans,
  Yuji_Syuku,
  Zen_Kaku_Gothic_New,
  Zen_Maru_Gothic,
} from "next/font/google";

// 各プロダクトの LP と同じ書体をバナーにだけ当てる。
// 和文フォントは unicode-range で分割配信されるので、実際に
// ダウンロードされるのはバナーで使う文字を含むファイルだけ。

/** ZUMI: 見出し（LP の h1/h2 と同じ 900） */
export const zenKakuGothicNew = Zen_Kaku_Gothic_New({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-zumi",
  preload: false,
});

/** ZUMI: 「済」の朱印 */
export const yujiSyuku = Yuji_Syuku({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-zumi-stamp",
  preload: false,
});

/** Clipnote: ロゴ・見出し */
export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-clipnote",
  preload: false,
});

/** ツケカン: ロゴ */
export const zenMaruGothic = Zen_Maru_Gothic({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-tukekan",
  preload: false,
});

export const featuredFontVariables = [
  zenKakuGothicNew.variable,
  yujiSyuku.variable,
  plusJakartaSans.variable,
  zenMaruGothic.variable,
].join(" ");
