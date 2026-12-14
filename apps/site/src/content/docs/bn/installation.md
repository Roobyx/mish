---
title: ইনস্টলেশন
description: Docker compose, Portainer এবং সোর্স থেকে চালানো।
---

## Docker compose (প্রস্তাবিত)

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| সার্ভিস               | পোর্ট   | উদ্দেশ্য                                                             |
| --------------------- | ------ | ------------------------------------------------------------------- |
| `mish`            | `9543` | API + ওয়েব ক্লায়েন্ট (Rust কোর এর সঙ্গে বান্ডল করা)                            |
| `mish-site`       | `3300` | ল্যান্ডিং পেজ + ডকস (স্বাভাবিক পোর্ট 3000; `MISH_SITE_PORT` দিয়ে বদলান) |
| `docker-socket-proxy` | —      | শুধু-GET Docker API অ্যাক্সেস (ঐচ্ছিক, শুধু Docker ভিউয়ের জন্য)            |

হোস্টের ফাইল সিস্টেমগুলো রিড-অনলি হিসেবে বাইন্ড-মাউন্ট করা হয়, অ্যাপটি শুধু `CAP_DAC_READ_SEARCH` সহ
একজন সুবিধাহীন ইউজার হিসেবে চলে, এবং কখনো সরাসরি `docker.sock` মাউন্ট করে না। অ্যাপের পোর্ট ডিফল্টভাবে
লুপব্যাকে পাবলিশ হয়। Docker যাতে পোর্ট ফরোয়ার্ড করতে পারে, সেজন্য কন্টেইনারটি `0.0.0.0:9543`-এ বাইন্ড
করে; `MISH_AUTH_TOKEN` সেট না থাকলে `/data/auth-token`-এ একটি টোকেন জেনারেট হয়। সেটি পড়ুন
`docker compose exec mish cat /data/auth-token` দিয়ে।

`docker-socket-proxy` এবং `mish-site` ঐচ্ছিক। প্রক্সিটি শুধু Docker ভিউগুলোকে ডেটা দেয়; এটি বাদ দিতে
সার্ভিসটি সরিয়ে দিন, `MISH_DOCKER=false` সেট করুন, এবং `mish` থেকে `DOCKER_HOST` ও `depends_on` সরান।
rootless Podman বা Docker-এ কোনো `/var/run/docker.sock` থাকে না, তাই সেক্ষেত্রে Docker ভিউ এমনিতেই
অনুপলব্ধ। `mish-site` শুধু এই ডকসগুলো পরিবেশন করে।

LAN থেকে অ্যাক্সেসের জন্য `MISH_PUBLISH_ADDR=0.0.0.0`, `MISH_BIND=0.0.0.0:9543`, একটি শক্তিশালী
`MISH_AUTH_TOKEN` এবং `MISH_ALLOWED_HOSTS` সেট করুন; দেখুন [নিরাপত্তা](/bn/security/)।

## Portainer

`deploy/compose/portainer-stack.yml` ব্যবহার করুন: **Stacks → Add stack → paste/upload → set environment
variables → Deploy**। `MISH_PORT`, `MISH_SITE_PORT`, `HOST_MOUNT`, `MISH_ROOTS`, `MISH_AUTH_TOKEN`,
`MISH_ALLOWED_HOSTS` এবং `DOCKER_HOST`-এর জন্য `deploy/compose/.env.example` দেখুন।

## CLI বাইনারি

প্রতিটি [GitHub রিলিজে](https://github.com/Roobyx/mish/releases/latest) `amd64` ও `arm64`-এর জন্য স্ট্যাটিক
Linux বাইনারি (musl) এবং `.sha256` চেকসাম যুক্ত থাকে: Docker ইমেজ যে বিল্ড চালায়, ঠিক সেটিই।
`mish-<version>-linux-<arch>.tar.gz` ডাউনলোড করুন, `sha256sum -c` দিয়ে যাচাই করুন, এক্সট্র্যাক্ট করে
`mish`-কে আপনার `PATH`-এ রাখুন। এটি নিজে নিজেই স্ক্যান, TUI এবং ডেমন চালায়; দেখুন [CLI](/bn/cli/)।

বাইনারিটি ওয়েব UI পরিবেশন করে না। সেজন্য দেখুন [কন্টেইনার ছাড়া](#কন্টেইনার-ছাড়া)।

## কন্টেইনার ছাড়া

পোর্ট 9543-এর ওয়েব UI হলো Bun API সার্ভার এবং বিল্ড করা ওয়েব ক্লায়েন্ট; সার্ভারটি `mish` ডেমন তদারকি
করে। 1.21.3-এর পরের রিলিজগুলোতে দুটোই `mish-web-<version>.tar.gz` হিসেবে যুক্ত থাকে (`server/`, `web/`
এবং `package.json`; সব আর্কিটেকচারের জন্য একটিই আর্কাইভ)। এটি এক্সট্র্যাক্ট করুন,
[Bun](https://bun.sh) ইনস্টল করুন, এবং সার্ভার চালু করুন:

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

`MISH_WEB_DIR` ছাড়া সার্ভার API-তে সাড়া দেয়, কিন্তু কোনো UI পরিবেশন করে না। README-তে একটি systemd
ইউনিট এবং সমস্যা সমাধানের একটি তালিকা আছে।

## সোর্স থেকে

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

কোর ডেমন এবং সার্ভার চালান:

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` আবশ্যক: এটি ছাড়া ডেমন প্রতিটি স্ক্যান প্রত্যাখ্যান করে। সার্ভার লুপব্যাক ছাড়া অন্য কোনো
ঠিকানায় বাইন্ড করলে `MISH_AUTH_TOKEN`-ও আবশ্যক। ওয়েব UI পরিবেশন করে `MISH_WEB_DIR`; এটি ছাড়া শুধু
API পাওয়া যায়।

## অনুমতি

স্ক্যান করা ফাইল সিস্টেমে কোরের ব্যাপক **রিড** অ্যাক্সেস দরকার। root-এর বদলে `CAP_DAC_READ_SEARCH` সহ
একজন সুবিধাহীন ইউজার হিসেবে চালানোই ভালো। Docker ইন্টিগ্রেশনের জন্য বাড়তি হিসেবে Docker API-তে অ্যাক্সেস
লাগে; শুধু-GET সকেট প্রক্সি ব্যবহার করুন।
