import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "カラーテーマ",
  layout: "レイアウト",
  themes: {
    obsidian: "黒に近い背景にティールのアクセント。",
    midnight: "濃紺の背景にクールなブルーのアクセント。",
    nord: "落ち着いた北極風のブルーグレーに霜のアクセント。",
    amber: "暖かみのあるチャコールにゴールドのアクセント。",
    paper: "暖かみのあるライトテーマにバーントオレンジのアクセント。",
    terminal: "モノクロの黒と蛍光グリーン。",
  },
  layouts: {
    floating: {
      name: "フローティング",
      description: "ドット柄のキャンバス、角丸のカード、グラデーションのレール。",
    },
    classic: { name: "クラシック", description: "フラットなパネルを端まで並べたワークスペース。" },
  },
};

export default appearance;
