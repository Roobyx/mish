import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "Connexion à mish…",
  tokenRequired: "Ce serveur exige un jeton d’accès.",
  token: "Jeton",
  rejected: "Ce jeton a été refusé.",
  checking: "Vérification…",
  unlock: "Déverrouiller",
};

export default auth;
