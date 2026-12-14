import type { Translation } from "../../translate.js";
import type en from "../en/table.js";

const table: Translation<typeof en> = {
  name: "名称",
  allocated: "分配大小",
  apparent: "表观大小",
  items: "项数",
  loadingFolders: "正在加载文件夹",
  loadingFolder: "正在加载文件夹",
  loadingCount: { other: "正在加载 {count} 个文件夹…" },
  collapse: "折叠",
  expand: "展开",
  docker: "docker",
  error: "错误",
  noSnapshot: "选择一个快照以查看其树。",
  empty: "此快照中没有项。",
};

export default table;
