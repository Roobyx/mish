---
title: انسٹالیشن
description: Docker compose، Portainer، اور سورس سے چلانا۔
---

## Docker compose (تجویز کردہ)

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| سروس                  | پورٹ   | مقصد                                                                         |
| --------------------- | ------ | ---------------------------------------------------------------------------- |
| `mish`                | `9543` | API + ویب کلائنٹ (Rust کور ساتھ شامل ہے)                                     |
| `mish-site`           | `3300` | لینڈنگ صفحہ + دستاویزات (کینونیکل 3000؛ `MISH_SITE_PORT` سے تبدیل کریں)     |
| `docker-socket-proxy` | —      | صرف GET والی Docker API رسائی (اختیاری، صرف Docker مناظر کے لیے)             |

ہوسٹ کے فائل سسٹمز صرف پڑھنے کے لیے bind-mount کیے جاتے ہیں، ایپ ایک غیر مراعات یافتہ صارف کے طور پر صرف
`CAP_DAC_READ_SEARCH` کے ساتھ چلتی ہے، اور یہ کبھی `docker.sock` کو براہِ راست ماؤنٹ نہیں کرتی۔ ایپ کا پورٹ
بطورِ طے شدہ لوپ بیک پر پبلش ہوتا ہے۔ کنٹینر `0.0.0.0:9543` پر بائنڈ کرتا ہے تاکہ Docker پورٹ فارورڈ کر سکے؛ اگر
`MISH_AUTH_TOKEN` سیٹ نہ ہو تو `/data/auth-token` میں ایک ٹوکن بنایا جاتا ہے۔ اسے اس طرح پڑھیں:
`docker compose exec mish cat /data/auth-token`۔

`docker-socket-proxy` اور `mish-site` اختیاری ہیں۔ پراکسی صرف Docker مناظر کو ڈیٹا دیتی ہے؛ اسے ہٹانے کے لیے
سروس ہٹائیں، `MISH_DOCKER=false` سیٹ کریں، اور `mish` سے `DOCKER_HOST` اور `depends_on`
ہٹا دیں۔ روٹ لیس Podman یا Docker پر `/var/run/docker.sock` موجود نہیں ہوتا، اس لیے Docker مناظر
ویسے بھی دستیاب نہیں ہوتے۔ `mish-site` صرف یہ دستاویزات فراہم کرتا ہے۔

LAN رسائی کے لیے `MISH_PUBLISH_ADDR=0.0.0.0`، `MISH_BIND=0.0.0.0:9543`، ایک مضبوط
`MISH_AUTH_TOKEN` اور `MISH_ALLOWED_HOSTS` سیٹ کریں؛ دیکھیں [سیکیورٹی](/ur/security/)۔

## Portainer

`deploy/compose/portainer-stack.yml` استعمال کریں: **Stacks → Add stack → paste/upload → set environment
variables → Deploy**۔ `MISH_PORT`، `MISH_SITE_PORT`، `HOST_MOUNT`، `MISH_ROOTS`، `MISH_AUTH_TOKEN`،
`MISH_ALLOWED_HOSTS` اور `DOCKER_HOST` کے لیے
`deploy/compose/.env.example` دیکھیں۔

## CLI بائنری

ہر [GitHub ریلیز](https://github.com/Roobyx/mish/releases/latest) کے ساتھ `amd64` اور `arm64` کے لیے
اسٹیٹک Linux بائنریز (musl) اور `.sha256` چیک سمز منسلک ہوتی ہیں: وہی بلڈ جو Docker امیج میں چلتا ہے۔
`mish-<version>-linux-<arch>.tar.gz` ڈاؤن لوڈ کریں، `sha256sum -c` سے اس کی جانچ کریں، اسے نکالیں اور
`mish` کو اپنے `PATH` میں رکھیں۔ یہ اسکینز، TUI اور ڈیمن خود ہی چلاتی ہے؛ دیکھیں [CLI](/ur/cli/)۔

بائنری ویب UI فراہم نہیں کرتی۔ اس کے لیے دیکھیں [کنٹینرز کے بغیر](#کنٹینرز-کے-بغیر)۔

## کنٹینرز کے بغیر

پورٹ 9543 پر ویب UI دراصل Bun API سرور اور بنا ہوا ویب کلائنٹ ہے؛ سرور `mish` ڈیمن کی نگرانی کرتا ہے۔
1.21.3 کے بعد کی ریلیزز دونوں کو `mish-web-<version>.tar.gz` کے طور پر منسلک کرتی ہیں (`server/`، `web/`
اور `package.json`؛ تمام آرکیٹیکچرز کے لیے ایک ہی آرکائیو)۔ اسے نکالیں،
[Bun](https://bun.sh) انسٹال کریں، اور سرور شروع کریں:

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

`MISH_WEB_DIR` کے بغیر سرور API کا جواب دیتا ہے لیکن کوئی UI فراہم نہیں کرتا۔ README میں ایک systemd یونٹ
اور مسائل کے حل کی فہرست موجود ہے۔

## سورس سے

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

کور ڈیمن اور سرور چلائیں:

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` لازمی ہے: اس کے بغیر ڈیمن ہر اسکین رد کر دیتا ہے۔ اگر سرور کسی نان لوپ بیک ایڈریس پر بائنڈ کرے
تو `MISH_AUTH_TOKEN` بھی لازمی ہے۔ ویب UI `MISH_WEB_DIR` ہی سے فراہم ہوتا ہے؛
اس کے بغیر صرف API دستیاب ہوتی ہے۔

## اجازتیں

کور کو اسکین ہونے والے فائل سسٹم تک وسیع **پڑھنے** کی رسائی درکار ہے۔ اسے روٹ کے بجائے
`CAP_DAC_READ_SEARCH` والے غیر مراعات یافتہ صارف کے طور پر چلانا بہتر ہے۔ Docker انٹیگریشن کو مزید
Docker API تک رسائی درکار ہے؛ صرف GET والی ساکٹ پراکسی استعمال کریں۔
