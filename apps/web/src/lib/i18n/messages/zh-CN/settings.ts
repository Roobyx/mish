import type { Translation } from "../../translate.js";
import type en from "../en/settings.js";

const settings: Translation<typeof en> = {
  intro: "运行状态与快照管理。",
  runtime: {
    title: "运行时",
    status: "状态",
    apiServer: "API 服务器",
    unreachable: "无法访问",
    connecting: "正在连接…",
    protocolUptime: "协议 v{protocol} · 运行时间 {uptime}",
    waitingHealth: "正在等待首次健康检查响应。",
    scanCore: "扫描核心",
    connected: "已连接",
    idle: "空闲",
    unknown: "未知",
    noHealth: "尚无健康信息。",
    access: "访问",
    readOnly: "只读",
    privacy: "无遥测 · 快照仅保存在此主机上。",
  },
  appearance: {
    title: "外观",
    storedHere: "保存在此浏览器中",
  },
  manage: {
    title: "扫描管理",
    selectAll: "全选",
    exportCsv: "导出 CSV",
    exportCsvHint: "请只选择一个已完成的快照以导出为 CSV",
    gc: "GC · 保留 3 个",
    gcHint: "删除除最近 3 个以外的所有快照",
    empty: "尚无快照。请使用页眉中的 <strong>+ 新建扫描</strong> 开始扫描。",
    select: "选择",
    selectRoot: "选择 {root}",
    root: "根路径",
    state: "状态",
    time: "时间",
    size: "大小",
    items: "项数",
    actions: "操作",
    filesDirs: "{files} · {dirs}",
    exportAsCsv: "导出为 CSV",
    exportRootAsCsv: "将 {root} 导出为 CSV",
    exported: "已将 {root} 导出为 CSV",
    deleted: { other: "已删除 {count} 个快照。" },
    gcRemoved: {
      other: "垃圾回收已移除 {count} 个快照。",
    },
    hint: "删除快照会移除其索引和清单。扫描过的文件绝不会被修改。",
    completedAvailable: {
      other: "有 {count} 个已完成的快照可用。",
    },
  },
  confirmDelete: {
    title: "删除快照",
    subtitle: "扫描过的文件不会受到任何影响。",
    body: {
      other: "删除 {count} 个快照？索引和清单将从数据目录中移除。",
    },
    deleting: "正在删除…",
  },
  confirmGc: {
    title: "垃圾回收",
    subtitle: "保留最近的 3 个快照。",
    body: "删除除最近 3 个以外的所有快照？扫描过的文件不会受到任何影响。",
    collecting: "正在回收…",
    run: "运行 GC",
  },
  language: {
    hint: "在你选择之前，将根据浏览器自动检测。",
  },
  uptime: {
    minutes: "{m} 分钟",
    hoursMinutes: "{h} 小时 {m} 分钟",
    daysHours: "{d} 天 {h} 小时",
  },
};

export default settings;
