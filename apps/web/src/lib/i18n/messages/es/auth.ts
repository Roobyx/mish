import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "Conectando con mish…",
  tokenRequired: "Este servidor requiere un token de acceso.",
  token: "Token",
  rejected: "Se rechazó ese token.",
  checking: "Comprobando…",
  unlock: "Desbloquear",
};

export default auth;
