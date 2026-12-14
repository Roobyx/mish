import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "正在读取主机文件系统",
  readingEllipsis: "正在读取主机文件系统…",
  noFilesystems:
    "在 {path} 下看不到任何主机文件系统。请将驱动器以只读方式挂载到该位置，然后重新加载。",
  mountedUnder: {
    other: "{count} 个文件系统以只读方式挂载在 {path} 下",
  },
  refresh: "刷新",
  coreUnreachable: "无法连接核心（{reason}），仅列出已配置的根目录。",
  systemMount: "系统挂载点",
  temperatureHint: "主机 hwmon 传感器报告的温度",
  cardTabs: "{name} 详细信息",
  tabs: {
    usage: "使用情况",
    details: "详细信息",
  },
  usedAria: "已用 {percent}",
  freeOf: "可用 {free}，共 {total}",
  usedPercent: "已用 {used} · {percent}",
  capacityUnavailable: "容量不可用",
  noFsStats: "主机未报告此挂载的文件系统统计信息",
  ioCumulative: "I/O 计数器为开机以来的累计值。",
  noCounters: "此挂载未提供硬件计数器。",
  scannedAgo: "已扫描 {size} · {ago}",
  neverScanned: "从未扫描",
  scan: "扫描",
  rescan: "重新扫描",
  scanning: "正在扫描…",
  facts: {
    model: "型号",
    serial: "序列号",
    device: "设备",
    backedBy: "底层设备",
    type: "类型",
    bus: "总线",
    filesystem: "文件系统",
    blockSize: "块大小",
    inodes: "inode",
    read: "读取",
    written: "写入",
    busy: "繁忙率",
    inFlight: "进行中",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{used} / {total} ({percent})",
  ioValue: {
    other: "{size} · {ops} 次操作",
  },
  busySinceBoot: "开机以来 {percent}",
  stats: {
    summary: "可用 {free}，共 {total} · 已用 {percent}",
    detail: "{path} ({containerPath}) · 已用 {used} · 可用 {free}，共 {total}",
  },
  mounts: {
    absoluteRoot: "绝对根目录",
  },
};

export default drives;
