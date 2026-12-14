import type { Translation } from "../../translate.js";
import type en from "../en/common.js";

const common: Translation<typeof en> = {
  language: "语言",
  never: "从未",
  justNow: "刚刚",
  cancel: "取消",
  delete: "删除",
  open: "打开",
  close: "关闭",
  closeDialog: "关闭对话框",
  howToFix: "解决方法",
  selected: { other: "已选择 {count} 项" },
  files: { other: "{count} 个文件" },
  dirs: { other: "{count} 个文件夹" },
  items: { other: "{count} 项" },
  snapshots: { other: "{count} 个快照" },
};

export default common;
