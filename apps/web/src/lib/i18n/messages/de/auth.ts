import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "Verbindung zu mish wird hergestellt…",
  tokenRequired: "Dieser Server erfordert ein Zugriffstoken.",
  token: "Token",
  rejected: "Dieses Token wurde abgelehnt.",
  checking: "Wird geprüft…",
  unlock: "Entsperren",
};

export default auth;
