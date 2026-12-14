import type { Translation } from "../../translate.js";
import type en from "../en/drives.js";

const drives: Translation<typeof en> = {
  reading: "হোস্ট ফাইল সিস্টেম পড়া হচ্ছে",
  readingEllipsis: "হোস্ট ফাইল সিস্টেম পড়া হচ্ছে…",
  noFilesystems:
    "{path}-এ কোনো হোস্ট ফাইল সিস্টেম দেখা যাচ্ছে না। সেখানে একটি ড্রাইভ রিড-অনলি মাউন্ট করে আবার লোড করুন।",
  mountedUnder: {
    one: "{path}-এর অধীনে {count}টি ফাইল সিস্টেম রিড-অনলি মাউন্ট করা আছে",
    other: "{path}-এর অধীনে {count}টি ফাইল সিস্টেম রিড-অনলি মাউন্ট করা আছে",
  },
  refresh: "রিফ্রেশ করুন",
  coreUnreachable: "কোরে পৌঁছানো যাচ্ছে না ({reason}) — শুধু কনফিগার করা রুট দেখানো হচ্ছে।",
  systemMount: "সিস্টেম মাউন্ট পয়েন্ট",
  temperatureHint: "হোস্টের hwmon সেন্সর থেকে পাওয়া তাপমাত্রা",
  cardTabs: "{name}-এর বিবরণ",
  tabs: {
    usage: "ব্যবহার",
    details: "বিবরণ",
  },
  usedAria: "{percent} ব্যবহৃত",
  freeOf: "{total}-এর মধ্যে {free} খালি",
  usedPercent: "{used} ব্যবহৃত · {percent}",
  capacityUnavailable: "ধারণক্ষমতার তথ্য নেই",
  noFsStats: "হোস্ট এই মাউন্টের কোনো ফাইল সিস্টেম পরিসংখ্যান দেয় না",
  ioCumulative: "I/O কাউন্টারগুলো বুট হওয়ার পর থেকে মোট হিসাব দেখায়।",
  noCounters: "এই মাউন্টের জন্য কোনো হার্ডওয়্যার কাউন্টার উপলব্ধ নেই।",
  scannedAgo: "{size} স্ক্যান হয়েছে · {ago}",
  neverScanned: "কখনও স্ক্যান হয়নি",
  scan: "স্ক্যান করুন",
  rescan: "আবার স্ক্যান করুন",
  scanning: "স্ক্যান হচ্ছে…",
  facts: {
    model: "মডেল",
    serial: "সিরিয়াল",
    device: "ডিভাইস",
    backedBy: "ভিত্তি",
    type: "ধরন",
    bus: "বাস",
    filesystem: "ফাইল সিস্টেম",
    blockSize: "ব্লকের আকার",
    inodes: "আইনোড",
    read: "পড়া হয়েছে",
    written: "লেখা হয়েছে",
    busy: "ব্যস্ত",
    inFlight: "অপেক্ষমাণ",
  },
  kinds: {
    hdd: "HDD",
    ssd: "SSD",
  },
  inodesValue: "{total}-এর মধ্যে {used} ({percent})",
  ioValue: {
    one: "{size} · {ops} অপ",
    other: "{size} · {ops} অপ",
  },
  busySinceBoot: "বুটের পর থেকে {percent}",
  stats: {
    summary: "{total}-এর মধ্যে {free} খালি · {percent} ব্যবহৃত",
    detail: "{path} ({containerPath}) · {used} ব্যবহৃত · {total}-এর মধ্যে {free} খালি",
  },
  mounts: {
    absoluteRoot: "পরম রুট",
  },
};

export default drives;
