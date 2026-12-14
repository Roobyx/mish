import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "ホストのファイルシステムを読み取り中",
  readingEllipsis: "ホストのファイルシステムを読み取り中…",
  noFilesystems:
    "{path} にホストのファイルシステムが見つかりません。そこにドライブを読み取り専用でマウントしてから再読み込みしてください。",
  mountedUnder: {
    other: "{path} 以下に読み取り専用でマウントされた{count}個のファイルシステム",
  },
  refresh: "更新",
  coreUnreachable: "コアに接続できません（{reason}）。構成されたルートのみを表示しています。",
  systemMount: "システムのマウントポイント",
  temperatureHint: "ホストの hwmon センサーが報告した温度",
  cardTabs: "{name} の詳細",
  tabs: {
    usage: "使用量",
    details: "詳細",
  },
  usedAria: "{percent} 使用",
  freeOf: "空き {free} / {total}",
  usedPercent: "{used} 使用 · {percent}",
  capacityUnavailable: "容量を取得できません",
  noFsStats: "このマウントのファイルシステム統計はホストから報告されていません",
  ioCumulative: "I/O カウンターは起動時からの累計です。",
  noCounters: "このマウントではハードウェアカウンターを利用できません。",
  scannedAgo: "{size} スキャン済み · {ago}",
  neverScanned: "未スキャン",
  scan: "スキャン",
  rescan: "再スキャン",
  scanning: "スキャン中…",
  facts: {
    model: "モデル",
    serial: "シリアル番号",
    device: "デバイス",
    backedBy: "基盤デバイス",
    type: "種類",
    bus: "バス",
    filesystem: "ファイルシステム",
    blockSize: "ブロックサイズ",
    inodes: "inode",
    read: "読み取り",
    written: "書き込み",
    busy: "ビジー率",
    inFlight: "処理中",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{used} / {total} ({percent})",
  ioValue: {
    other: "{size} · {ops}回",
  },
  busySinceBoot: "起動時から {percent}",
  stats: {
    summary: "空き {free} / {total} · {percent} 使用",
    detail: "{path} ({containerPath}) · {used} 使用 · 空き {free} / {total}",
  },
  mounts: {
    absoluteRoot: "絶対ルート",
  },
};

export default drives;
