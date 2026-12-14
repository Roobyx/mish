import type { Translation } from "../../translate.js";
import type en from "../en/errors.js";

const errors: Translation<typeof en> = {
  codes: {
    internal_error: "সার্ভারে একটি অপ্রত্যাশিত ত্রুটি হয়েছে। বিস্তারিত জানতে সার্ভার লগ দেখুন।",
    not_found: "এই অনুরোধের সঙ্গে কোনো রুট বা রিসোর্স মেলেনি।",
    unauthorized:
      "একটি বেয়ারার টোকেন প্রয়োজন। MISH_AUTH_TOKEN বা <dataDir>/auth-token ব্যবহার করে Authorization: Bearer <token> পাঠান।",
    forbidden_host: "Host হেডারটি অনুমোদিত তালিকায় নেই।",
    cross_site_request: "অনুরোধটি অন্য একটি সাইট থেকে এসেছে। একই অরিজিনে mish UI খুলুন।",
    invalid_origin: "Origin হেডারটি বৈধ URL নয়।",
    cross_origin_request: "Origin অনুরোধের Host-এর সঙ্গে মেলে না।",
    unsupported_media_type: "অনিরাপদ অনুরোধে Content-Type: application/json ব্যবহার করতে হবে।",
    rate_limited: "গত এক মিনিটে অনেক বেশি অনুরোধ এসেছে। একটু অপেক্ষা করে আবার চেষ্টা করুন।",
    payload_too_large: "অনুরোধের বডি MISH_MAX_BODY_BYTES (ডিফল্ট ১ MiB)-এর চেয়ে বড়।",
    docker_disabled: "Docker ইন্টিগ্রেশন বন্ধ আছে। এই রুটগুলো চালু করতে MISH_DOCKER=true সেট করুন।",
    invalid_json: "অনুরোধের বডি বৈধ JSON নয়।",
    invalid_roots: "roots-এ ১ থেকে ৩২টি খালি নয় এমন স্ট্রিং থাকতে হবে।",
    invalid_cron: "cron-কে ৫-ফিল্ডের একটি ক্রন এক্সপ্রেশন হতে হবে (যেমন 0 3 * * *)।",
    invalid_enabled: "enabled-কে বুলিয়ান হতে হবে।",
    invalid_export_format: "format-এর মান csv বা json হতে হবে।",
    invalid_keep: "keep-কে একটি সংখ্যা হতে হবে।",
    invalid_docker_overlay_request: "scan ও container দুটি কোয়েরি প্যারামিটারই প্রয়োজন।",
    scheduler_unavailable: "এই সার্ভারে শিডিউলার উপলব্ধ নয়।",
    too_many_streams:
      "একসঙ্গে অনেক বেশি প্রোগ্রেস স্ট্রিম চলছে। স্ক্যানের অন্য একটি ট্যাব বন্ধ করে আবার চেষ্টা করুন।",
    parse_error: "কোর এমন একটি রেসপন্স দিয়েছে যা সার্ভার পার্স করতে পারেনি।",
    invalid_request: "সার্ভার কোরকে একটি অবৈধ JSON-RPC অনুরোধ পাঠিয়েছে।",
    method_not_found: "কোর এই মেথড সমর্থন করে না। সার্ভার ও কোরের ভার্সন হয়তো মিলছে না।",
    invalid_params: "কোর অনুরোধের প্যারামিটার প্রত্যাখ্যান করেছে।",
    conflict: "একটি সাংঘর্ষিক অপারেশনের কারণে কোর অনুরোধটি প্রত্যাখ্যান করেছে।",
    unsupported_format: "স্ন্যাপশটটি এমন একটি ইনডেক্স ফরম্যাট ব্যবহার করে যা এই বিল্ড সমর্থন করে না।",
    core_unavailable:
      "mish কোরে পৌঁছানো যাচ্ছে না। MISH_CORE_BIN ও MISH_CORE_SOCKET পরীক্ষা করুন, তারপর কন্টেইনারের লগ দেখুন।",
  },
};

export default errors;
