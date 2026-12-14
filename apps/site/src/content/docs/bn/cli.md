---
title: CLI রেফারেন্স
description: mish-এর কমান্ডগুলো, JSON-ফার্স্ট এবং রিড-অনলি।
---

প্রতিটি কমান্ড `--json` গ্রহণ করে এবং stdout-এ একটি JSON অবজেক্ট লেখে। গ্লোবাল ফ্ল্যাগ: `--data-dir`,
`--snapshot`।

| কমান্ড                        | উদ্দেশ্য                                                                                                                           |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`      | পাথ স্ক্যান ও ইনডেক্স করা (`--incremental`, `--one-file-system`, `--follow-symlinks`, `--exclude <glob>`, `--apparent`, `--threads N`) |
| `mish daemon`              | Unix-সকেট JSON-RPC ডেমন চালানো (`--socket`, `--data-dir`)                                                                    |
| `mish ls [path]`           | চাইল্ড এন্ট্রির তালিকা (`--sort`, `--limit`)                                                                                               |
| `mish du [path]`           | সাবট্রির আকার (`--depth`, `--apparent`)                                                                                           |
| `mish top [path]`          | সবচেয়ে বড় এন্ট্রি (`-n`, `--kind`, `--metric alloc\|apparent\|items`)                                                               |
| `mish find [path]`         | `--size`, `--mtime`, `--ext`, `--owner`, `--dupe` দিয়ে ফিল্টার                                                                       |
| `mish tree [path]`         | শ্রেণিবিন্যাস প্রিন্ট করা (`--depth`)                                                                                                   |
| `mish tui [path]`          | চাইল্ড এন্ট্রিগুলো আকার-অনুপাতের বার হিসেবে ব্রাউজ করা (`--limit`, `--metric`, `--sort`)                                                                   |
| `mish ext [path]`          | এক্সটেনশন অনুযায়ী বিভাজন                                                                                                               |
| `mish diff <a> <b>`        | স্ন্যাপশটগুলোর মধ্যে বৃদ্ধি/হ্রাস                                                                                                   |
| `mish docker`              | কন্টেইনার, আকার, মাউন্ট (`--stats`)                                                                                             |
| `mish export <snap>`       | এক্সপোর্ট (`--format csv\|json`)                                                                                                     |
| `mish snapshots`           | `list`, `delete <id>`, `gc --keep N`                                                                                              |
| `mish config`              | `get`, `set <key> <value>`                                                                                                        |
| `mish completions <shell>` | শেল কমপ্লিশন                                                                                                                 |

## মেট্রিক

- **allocated** (`sizeAlloc`) — বাস্তবে ব্যবহৃত ব্লক (`st_blocks * 512`); এটিই ডিফল্ট।
- **apparent** (`sizeApparent`) — ফাইলের লজিক্যাল আকার।

বরাদ্দকৃত মোট হিসাবে হার্ডলিংক করা ফাইল একবারই গোনা হয়; স্পার্স ফাইল দুটো মেট্রিকই দেখায়।

## টার্মিনাল ভিউ

`mish tui [path]` হলো ইন্টারঅ্যাকটিভ টার্মিনাল ভিউ: এটি একটি পাথের চাইল্ড এন্ট্রিগুলো আকার-অনুপাতের বার
হিসেবে দেখায় এবং একবারে এক লাইনের একটি কমান্ড পড়ে, তাই এটি SSH-এর ওপর, পাইপের ভেতরে এবং termios স্তর
ছাড়া টার্মিনালেও কাজ করে। ফাঁকা লাইন দিলে পরের পেজে যায়; শুধু একটি সংখ্যা দিলে সেই চাইল্ড খোলে।

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

`--json` একটি পেজ JSON হিসেবে দিয়ে বেরিয়ে যায়, তাই একই ভিউ স্ক্রিপ্টেও ব্যবহার করা যায়।

## উদাহরণ

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
