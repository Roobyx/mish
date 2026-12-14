import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "mish に接続中…",
  tokenRequired: "このサーバーにはアクセストークンが必要です。",
  token: "トークン",
  rejected: "このトークンは拒否されました。",
  checking: "確認中…",
  unlock: "ロック解除",
};

export default auth;
