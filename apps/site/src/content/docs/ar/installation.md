---
title: التثبيت
description: Docker compose وPortainer والتشغيل من المصدر.
---

## Docker compose (موصى به)

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| الخدمة                | المنفذ | الغرض                                                               |
| --------------------- | ------ | ------------------------------------------------------------------- |
| `mish`            | `9543` | API + عميل الويب (يتضمن نواة Rust)                                  |
| `mish-site`       | `3300` | الصفحة الرئيسية + التوثيق (المعتمد 3000؛ غيّره عبر `MISH_SITE_PORT`) |
| `docker-socket-proxy` | —      | وصول إلى Docker API بـ GET فقط (اختياري، لطرق عرض Docker فقط)       |

تُركَّب أنظمة ملفات المضيف بربط للقراءة فقط، ويعمل التطبيق بمستخدم غير مميز لا يملك إلا
`CAP_DAC_READ_SEARCH`، ولا يركّب `docker.sock` مباشرةً أبدًا. يُنشر منفذ التطبيق على واجهة
loopback افتراضيًا. تربط الحاوية `0.0.0.0:9543` كي يتمكن Docker من تمرير المنفذ؛ وإذا لم يُضبط
`MISH_AUTH_TOKEN`، يُولَّد رمز في `/data/auth-token`. اقرأه باستخدام
`docker compose exec mish cat /data/auth-token`.

الخدمتان `docker-socket-proxy` و`mish-site` اختياريتان. لا يغذّي الوكيل إلا طرق عرض Docker؛ ولإزالته،
احذف الخدمة، واضبط `MISH_DOCKER=false`، واحذف `DOCKER_HOST` و`depends_on` من
`mish`. وعلى Podman أو Docker بدون root لا يوجد `/var/run/docker.sock`، لذا تكون طرق عرض Docker
غير متاحة في الحالتين. أما `mish-site` فلا يقدّم إلا هذا التوثيق.

للوصول عبر الشبكة المحلية، اضبط `MISH_PUBLISH_ADDR=0.0.0.0` و`MISH_BIND=0.0.0.0:9543` و
`MISH_AUTH_TOKEN` قويًا و`MISH_ALLOWED_HOSTS`؛ راجع [الأمان](/ar/security/).

## Portainer

استخدم `deploy/compose/portainer-stack.yml`: **Stacks → Add stack → الصق/ارفع → اضبط متغيرات
البيئة → Deploy**. راجع `deploy/compose/.env.example` للاطلاع على `MISH_PORT`،
و`MISH_SITE_PORT`، و`HOST_MOUNT`، و`MISH_ROOTS`، و`MISH_AUTH_TOKEN`،
و`MISH_ALLOWED_HOSTS`، و`DOCKER_HOST`.

## الملف التنفيذي لـ CLI

يُرفق كل [إصدار على GitHub](https://github.com/Roobyx/mish/releases/latest) ملفات تنفيذية ثابتة لـ Linux
(musl) لمعماريتي `amd64` و`arm64` مع مجاميع تحقق `.sha256`: وهو البناء نفسه الذي تشغّله صورة
Docker. نزّل `mish-<version>-linux-<arch>.tar.gz`، وتحقق منه باستخدام `sha256sum -c`، ثم استخرجه
وضع `mish` في `PATH`. يشغّل عمليات الفحص وواجهة TUI والبرنامج الخفي بمفرده؛ راجع [CLI](/ar/cli/).

لا يقدّم الملف التنفيذي واجهة الويب. ولذلك، راجع [بدون حاويات](#بدون-حاويات).

## بدون حاويات

واجهة الويب على المنفذ 9543 هي خادم API المبني على Bun مع عميل الويب المبني؛ ويشرف الخادم على
البرنامج الخفي `mish`. الإصدارات بعد 1.21.3 ترفقهما معًا في `mish-web-<version>.tar.gz` (`server/` و`web/`
و`package.json`؛ أرشيف واحد لكل المعماريات). استخرجه، وثبّت
[Bun](https://bun.sh)، وشغّل الخادم:

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

بدون `MISH_WEB_DIR` يجيب الخادم عن API لكنه لا يقدّم أي واجهة. ويتضمن ملف README وحدة systemd
وقائمة لاستكشاف الأخطاء وإصلاحها.

## من المصدر

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

شغّل البرنامج الخفي للنواة والخادم:

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` مطلوب: بدونه يرفض البرنامج الخفي كل عملية فحص. وإذا ربط الخادم عنوانًا غير
loopback فإنه يتطلب أيضًا `MISH_AUTH_TOKEN`. و`MISH_WEB_DIR` هو ما يقدّم واجهة الويب؛
بدونه لا تتوفر إلا API.

## الصلاحيات

تحتاج النواة إلى صلاحية **قراءة** واسعة على نظام الملفات المفحوص. يُفضَّل تشغيلها بمستخدم
غير مميز مع `CAP_DAC_READ_SEARCH` بدلًا من root. ويحتاج تكامل Docker أيضًا إلى الوصول إلى
Docker API؛ استخدم وكيل المقبس الذي يسمح بـ GET فقط.
