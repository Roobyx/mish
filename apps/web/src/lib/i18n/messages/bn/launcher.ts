import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "হোস্ট ফাইল সিস্টেম {path}-এ রিড-অনলি মাউন্ট করা আছে। একটি ড্রাইভ বা মাউন্ট বেছে নিন, অথবা এক বা একাধিক পাথ লিখুন (প্রতি লাইনে একটি, বা কমা দিয়ে আলাদা করে)। স্ক্যান রিড-অনলি।",
  mountsLegend: "হোস্টের ড্রাইভ / মাউন্ট",
  unknownFs: "অজানা ফাইল সিস্টেম",
  systemMount: "সিস্টেম মাউন্ট পয়েন্ট",
  selected: "নির্বাচিত",
  rootPaths: "রুট পাথ",
  scan: "স্ক্যান করুন",
  scanning: "স্ক্যান হচ্ছে…",
  crossFs: "মাউন্ট করা অন্যান্য ফাইল সিস্টেমও অন্তর্ভুক্ত করুন (না হলে স্ক্যান মাউন্টের সীমানায় থেমে যায়)",
  exclude: "বাদ দেওয়ার পাথ (গ্লোব, প্রতি লাইনে একটি বা কমা দিয়ে আলাদা)",
  starting: "স্ক্যান শুরু হচ্ছে",
  startingEllipsis: "স্ক্যান শুরু হচ্ছে…",
  needRoot: "অন্তত একটি রুট পাথ লিখুন।",
};

export default launcher;
