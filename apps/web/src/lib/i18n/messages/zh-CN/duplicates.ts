import type { Translation } from "../../translate.js";
import type en from "../en/duplicates.js";

const duplicates: Translation<typeof en> = {
  matchMode: "重复匹配方式",
  modes: {
    nameSize: "名称+大小",
    nameSizeMtime: "名称+大小+修改时间",
  },
  scanningFor: "正在扫描重复文件",
  scanning: "正在扫描…",
  scanningLong: "正在扫描重复文件…",
  summary: {
    other: "{count} 组 · 浪费 {wasted}",
  },
  empty: "此范围内未找到重复文件。",
  count: "{count}×",
  wasted: "浪费 {size}",
  copyPath: "复制路径",
  copiedPath: "已复制路径",
  copy: "复制",
  copied: "已复制",
};

export default duplicates;
