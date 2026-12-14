import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "ホストのファイルシステムは {path} に読み取り専用でマウントされています。ドライブまたはマウントを選択するか、パスを1つ以上入力してください（1行に1つ、またはコンマ区切り）。スキャンは読み取り専用です。",
  mountsLegend: "ホスト上のドライブ/マウント",
  unknownFs: "不明なファイルシステム",
  systemMount: "システムのマウントポイント",
  selected: "選択済み",
  rootPaths: "ルートパス",
  scan: "スキャン",
  scanning: "スキャン中…",
  crossFs: "ほかのマウントされたファイルシステムも含める（含めない場合はマウント境界で停止します）",
  exclude: "除外するパス（glob、1行に1つまたはコンマ区切り）",
  starting: "スキャンを開始中",
  startingEllipsis: "スキャンを開始中…",
  needRoot: "ルートパスを1つ以上入力してください。",
};

export default launcher;
