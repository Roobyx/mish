import type { Translation } from "../../translate.js";
import type en from "../en/schedules.js";

const schedules: Translation<typeof en> = {
  roots: "根路径",
  cron: "cron",
  enabled: "启用",
  add: "添加",
  adding: "正在添加…",
  help: "cron 格式：分 时 日 月 星期（5 个字段）。",
  example: "示例：{cron} = 每天 03:00。",
  needRoot: "请至少输入一个根路径。",
  cronFields: "cron 必须恰好包含 5 个字段。",
  refreshing: "正在刷新计划任务",
  refreshingEllipsis: "正在刷新计划任务…",
  loading: "正在加载计划任务",
  loadingEllipsis: "正在加载计划任务…",
  empty: "未配置计划任务。",
  statusEnabled: "已启用",
  statusDisabled: "已禁用",
  next: "下次：{time}",
  last: "上次：{time}",
  lastWithScan: "上次：{time} · {scanId}",
};

export default schedules;
