import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "主机文件系统以只读方式挂载在 {path}。请选择驱动器或挂载点，或输入一个或多个路径（每行一个，或用逗号分隔）。扫描为只读操作。",
  mountsLegend: "主机上的驱动器/挂载点",
  unknownFs: "未知文件系统",
  systemMount: "系统挂载点",
  selected: "已选择",
  rootPaths: "根路径",
  scan: "扫描",
  scanning: "正在扫描…",
  crossFs: "包含其他已挂载的文件系统（否则会在挂载边界处停止）",
  exclude: "排除路径（glob 模式，每行一个或用逗号分隔）",
  starting: "正在启动扫描",
  startingEllipsis: "正在启动扫描…",
  needRoot: "请至少输入一个根路径。",
};

export default launcher;
