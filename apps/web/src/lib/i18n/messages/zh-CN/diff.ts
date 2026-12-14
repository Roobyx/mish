import type { Translation } from "../../translate.js";
import type en from "../en/diff.js";

const diff: Translation<typeof en> = {
  baseline: "基准",
  baselineScan: "基准扫描",
  selectBaseline: "选择基准",
  comparingSnapshots: "正在比较快照",
  comparing: "正在比较…",
  noCandidates: "没有其他已完成的扫描可供比较。",
  pickBaseline: "请选择要比较的基准扫描。",
  before: "之前",
  after: "之后",
  delta: "Δ",
  added: "新增",
  removed: "移除",
  sections: {
    grown: "增大",
    shrunk: "缩小",
    added: "新增",
    removed: "移除",
  },
  none: "无。",
  path: "路径",
  size: "大小",
  showingFirst: "显示 {total} 项中的前 {shown} 项。",
};

export default diff;
