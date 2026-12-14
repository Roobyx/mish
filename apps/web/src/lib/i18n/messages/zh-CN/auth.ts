import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "正在连接 mish…",
  tokenRequired: "此服务器需要访问令牌。",
  token: "令牌",
  rejected: "该令牌已被拒绝。",
  checking: "正在检查…",
  unlock: "解锁",
};

export default auth;
