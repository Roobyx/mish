import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error:
      "Server mengalami kesalahan tak terduga. Periksa log server untuk detail lengkapnya.",
    not_found: "Tidak ada rute atau sumber daya yang cocok dengan permintaan ini.",
    unauthorized:
      "Token bearer diperlukan. Kirim Authorization: Bearer <token>, menggunakan MISH_AUTH_TOKEN atau <dataDir>/auth-token.",
    forbidden_host: "Header Host tidak ada dalam daftar yang diizinkan.",
    cross_site_request: "Permintaan berasal dari situs lain. Buka UI mish pada origin yang sama.",
    invalid_origin: "Header Origin bukan URL yang valid.",
    cross_origin_request: "Origin tidak cocok dengan Host permintaan.",
    unsupported_media_type:
      "Permintaan tidak aman harus menggunakan Content-Type: application/json.",
    rate_limited:
      "Terlalu banyak permintaan dalam satu menit terakhir. Tunggu sebentar lalu coba lagi.",
    payload_too_large: "Isi permintaan lebih besar dari MISH_MAX_BODY_BYTES (default 1 MiB).",
    docker_disabled:
      "Integrasi Docker nonaktif. Atur MISH_DOCKER=true untuk mengaktifkan rute ini.",
    invalid_json: "Isi permintaan bukan JSON yang valid.",
    invalid_roots: "roots harus berisi 1..32 string yang tidak kosong.",
    invalid_cron: "cron harus berupa ekspresi cron 5 kolom, misalnya 0 3 * * *.",
    invalid_enabled: "enabled harus berupa boolean.",
    invalid_export_format: "format harus csv atau json.",
    invalid_keep: "keep harus berupa angka.",
    invalid_docker_overlay_request: "Parameter kueri scan dan container keduanya wajib diisi.",
    scheduler_unavailable: "Penjadwal tidak tersedia di server ini.",
    too_many_streams:
      "Terlalu banyak aliran progres bersamaan. Tutup tab pemindaian lain lalu coba lagi.",
    parse_error: "Core mengembalikan respons yang tidak dapat diurai oleh server.",
    invalid_request: "Server mengirim permintaan JSON-RPC yang tidak valid ke core.",
    method_not_found:
      "Core tidak mengimplementasikan metode ini. Versi server dan core mungkin tidak cocok.",
    invalid_params: "Core menolak parameter permintaan.",
    conflict: "Core menolak permintaan karena ada operasi yang bertentangan.",
    unsupported_format: "Snapshot menggunakan format indeks yang tidak didukung oleh build ini.",
    core_unavailable:
      "Core mish tidak dapat dijangkau. Periksa MISH_CORE_BIN dan MISH_CORE_SOCKET, lalu baca log kontainer.",
  },
};

export default errors;
