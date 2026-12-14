import type { Translation } from "../../translate.js";
import type en from "../en/search.js";

const search: Translation<typeof en> = {
  name: "名称",
  namePlaceholder: "包含…",
  extension: "扩展名",
  kind: "类型",
  any: "任意",
  kinds: {
    file: "文件",
    directory: "文件夹",
    symlink: "符号链接",
    special: "特殊文件",
  },
  minBytes: "最小字节数",
  maxBytes: "最大字节数",
  search: "搜索",
  searching: "正在搜索",
  searchingEllipsis: "正在搜索…",
  noMatches: "没有匹配项。",
  allocated: "分配大小",
  apparent: "表观大小",
};

export default search;
