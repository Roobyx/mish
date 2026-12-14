import type { Translation } from "../../translate.js";
import type en from "../en/settings.js";

const settings: Translation<typeof en> = {
  intro: "ランタイムの状態とスナップショットの管理。",
  runtime: {
    title: "ランタイム",
    status: "状態",
    apiServer: "API サーバー",
    unreachable: "接続不可",
    connecting: "接続中…",
    protocolUptime: "プロトコル v{protocol} · 稼働時間 {uptime}",
    waitingHealth: "最初のヘルス応答を待っています。",
    scanCore: "スキャンコア",
    connected: "接続済み",
    idle: "アイドル",
    unknown: "不明",
    noHealth: "ヘルス情報はまだありません。",
    access: "アクセス",
    readOnly: "読み取り専用",
    privacy: "テレメトリなし · スナップショットはこのホストから外に出ません。",
  },
  appearance: {
    title: "外観",
    storedHere: "このブラウザーに保存",
  },
  manage: {
    title: "スキャンの管理",
    selectAll: "すべて選択",
    exportCsv: "CSV エクスポート",
    exportCsvHint: "CSV としてエクスポートする完了済みスナップショットを1つだけ選択してください",
    gc: "GC · 3個を保持",
    gcHint: "最新の3個を除くすべてのスナップショットを削除",
    empty:
      "スナップショットはまだありません。ヘッダーの <strong>+ 新規スキャン</strong> から開始してください。",
    select: "選択",
    selectRoot: "{root} を選択",
    root: "ルート",
    state: "状態",
    time: "日時",
    size: "サイズ",
    items: "項目数",
    actions: "操作",
    filesDirs: "{files} · {dirs}",
    exportAsCsv: "CSV としてエクスポート",
    exportRootAsCsv: "{root} を CSV としてエクスポート",
    exported: "{root} を CSV としてエクスポートしました",
    deleted: { other: "{count}個のスナップショットを削除しました。" },
    gcRemoved: {
      other: "ガベージコレクションで{count}個のスナップショットを削除しました。",
    },
    hint: "スナップショットを削除すると、そのインデックスとマニフェストが削除されます。スキャンしたファイルが変更されることはありません。",
    completedAvailable: {
      other: "完了済みのスナップショットが{count}個あります。",
    },
  },
  confirmDelete: {
    title: "スナップショットの削除",
    subtitle: "スキャンしたファイルには一切触れません。",
    body: {
      other:
        "{count}個のスナップショットを削除しますか？インデックスとマニフェストがデータフォルダーから削除されます。",
    },
    deleting: "削除中…",
  },
  confirmGc: {
    title: "ガベージコレクション",
    subtitle: "最新の3個のスナップショットを保持します。",
    body: "最新の3個を除くすべてのスナップショットを削除しますか？スキャンしたファイルには一切触れません。",
    collecting: "収集中…",
    run: "GC を実行",
  },
  language: {
    hint: "選択するまではブラウザーの設定から検出されます。",
  },
  uptime: {
    minutes: "{m}分",
    hoursMinutes: "{h}時間{m}分",
    daysHours: "{d}日{h}時間",
  },
};

export default settings;
