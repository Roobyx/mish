import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "Conectando ao mish…",
  tokenRequired: "Este servidor exige um token de acesso.",
  token: "Token",
  rejected: "Esse token foi rejeitado.",
  checking: "Verificando…",
  unlock: "Desbloquear",
};

export default auth;
