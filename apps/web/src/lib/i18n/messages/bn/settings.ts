import type { Translation } from "../../translate.js";
import type en from "../en/settings.js";

const settings: Translation<typeof en> = {
  intro: "রানটাইম স্ট্যাটাস ও স্ন্যাপশট ব্যবস্থাপনা।",
  runtime: {
    title: "রানটাইম",
    status: "স্ট্যাটাস",
    apiServer: "API সার্ভার",
    unreachable: "সংযোগ করা যাচ্ছে না",
    connecting: "সংযোগ হচ্ছে…",
    protocolUptime: "প্রোটোকল v{protocol} · আপটাইম {uptime}",
    waitingHealth: "প্রথম হেলথ রেসপন্সের অপেক্ষা করা হচ্ছে।",
    scanCore: "স্ক্যান কোর",
    connected: "সংযুক্ত",
    idle: "নিষ্ক্রিয়",
    unknown: "অজানা",
    noHealth: "এখনও কোনো হেলথ তথ্য নেই।",
    access: "অ্যাক্সেস",
    readOnly: "রিড-অনলি",
    privacy: "কোনো টেলিমেট্রি নেই · স্ন্যাপশট এই হোস্টেই থাকে।",
  },
  appearance: {
    title: "চেহারা",
    storedHere: "এই ব্রাউজারে সংরক্ষিত",
  },
  manage: {
    title: "স্ক্যান ব্যবস্থাপনা",
    selectAll: "সব নির্বাচন করুন",
    exportCsv: "CSV এক্সপোর্ট করুন",
    exportCsvHint: "CSV হিসেবে এক্সপোর্ট করতে ঠিক একটি সম্পন্ন স্ন্যাপশট নির্বাচন করুন",
    gc: "GC · ৩টি রাখুন",
    gcHint: "সবচেয়ে সাম্প্রতিক ৩টি ছাড়া সব স্ন্যাপশট মুছুন",
    empty: "এখনও কোনো স্ন্যাপশট নেই। হেডারের <strong>+ নতুন স্ক্যান</strong> দিয়ে একটি শুরু করুন।",
    select: "নির্বাচন করুন",
    selectRoot: "{root} নির্বাচন করুন",
    root: "রুট",
    state: "অবস্থা",
    time: "সময়",
    size: "আকার",
    items: "আইটেম",
    actions: "অ্যাকশন",
    filesDirs: "{files} · {dirs}",
    exportAsCsv: "CSV হিসেবে এক্সপোর্ট করুন",
    exportRootAsCsv: "{root} CSV হিসেবে এক্সপোর্ট করুন",
    exported: "{root} CSV হিসেবে এক্সপোর্ট হয়েছে",
    deleted: { one: "{count}টি স্ন্যাপশট মুছে ফেলা হয়েছে।", other: "{count}টি স্ন্যাপশট মুছে ফেলা হয়েছে।" },
    gcRemoved: {
      one: "গারবেজ কালেকশন {count}টি স্ন্যাপশট সরিয়েছে।",
      other: "গারবেজ কালেকশন {count}টি স্ন্যাপশট সরিয়েছে।",
    },
    hint: "স্ন্যাপশট মুছলে তার ইনডেক্স ও ম্যানিফেস্ট সরিয়ে ফেলা হয়। স্ক্যান করা ফাইল কখনও পরিবর্তন করা হয় না।",
    completedAvailable: {
      one: "{count}টি সম্পন্ন স্ন্যাপশট উপলব্ধ।",
      other: "{count}টি সম্পন্ন স্ন্যাপশট উপলব্ধ।",
    },
  },
  confirmDelete: {
    title: "স্ন্যাপশট মুছুন",
    subtitle: "স্ক্যান করা ফাইলে কখনও হাত দেওয়া হয় না।",
    body: {
      one: "{count}টি স্ন্যাপশট মুছবেন? ইনডেক্স ও ম্যানিফেস্ট ডেটা ডিরেক্টরি থেকে সরিয়ে ফেলা হবে।",
      other: "{count}টি স্ন্যাপশট মুছবেন? ইনডেক্স ও ম্যানিফেস্ট ডেটা ডিরেক্টরি থেকে সরিয়ে ফেলা হবে।",
    },
    deleting: "মোছা হচ্ছে…",
  },
  confirmGc: {
    title: "গারবেজ কালেকশন",
    subtitle: "সবচেয়ে সাম্প্রতিক ৩টি স্ন্যাপশট রাখুন।",
    body: "সবচেয়ে সাম্প্রতিক ৩টি ছাড়া সব স্ন্যাপশট মুছবেন? স্ক্যান করা ফাইলে কখনও হাত দেওয়া হয় না।",
    collecting: "পরিষ্কার করা হচ্ছে…",
    run: "GC চালান",
  },
  language: {
    hint: "আপনি কোনো ভাষা বেছে না নেওয়া পর্যন্ত এটি আপনার ব্রাউজার থেকে শনাক্ত করা হয়।",
  },
  uptime: {
    minutes: "{m} মি",
    hoursMinutes: "{h} ঘ {m} মি",
    daysHours: "{d} দি {h} ঘ",
  },
};

export default settings;
