import type { Translation } from "../../translate.js";
import type en from "../en/auth.js";

const auth: Translation<typeof en> = {
  connecting: "Menghubungkan ke mish…",
  tokenRequired: "Server ini memerlukan token akses.",
  token: "Token",
  rejected: "Token tersebut ditolak.",
  checking: "Memeriksa…",
  unlock: "Buka kunci",
};

export default auth;
