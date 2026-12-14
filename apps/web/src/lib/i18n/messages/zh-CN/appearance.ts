import type { Translation } from "../../translate.js";
import type en from "../en/appearance.js";

const appearance: Translation<typeof en> = {
  colourTheme: "颜色主题",
  layout: "布局",
  themes: {
    obsidian: "近黑色背景，搭配青绿色强调色。",
    midnight: "深海军蓝背景，搭配冷蓝色强调色。",
    nord: "柔和的极地蓝灰色，搭配霜白强调色。",
    amber: "暖炭灰色，搭配金色强调色。",
    paper: "暖色浅色主题，搭配焦橙色强调色。",
    terminal: "单色黑底与荧光绿。",
  },
  layouts: {
    floating: {
      name: "浮动",
      description: "点状画布、圆角卡片和渐变侧栏。",
    },
    classic: { name: "经典", description: "铺满边缘的工作区，搭配扁平面板。" },
  },
};

export default appearance;
