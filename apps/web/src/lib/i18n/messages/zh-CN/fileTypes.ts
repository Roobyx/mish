import type { Translation } from "../../translate.js";
import type en from "../en/fileTypes.js";

const fileTypes: Translation<typeof en> = {
  title: "主要文件类型",
  inScope: "范围内 {size}",
  clearFilter: "清除筛选",
  tooltip: {
    other: "{label} · {count} 个文件 · {size}",
  },
  groups: {
    photos: "照片",
    videos: "视频",
    audio: "音频",
    packages: "软件包",
    executables: "可执行文件",
    documents: "文档",
    caches: "缓存/日志",
    others: "其他",
  },
};

export default fileTypes;
