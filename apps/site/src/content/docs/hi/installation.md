---
title: इंस्टॉलेशन
description: Docker compose, Portainer, और सोर्स से चलाना।
---

## Docker compose (सुझाया गया)

```bash
git clone https://github.com/Roobyx/mish
cd mish
docker compose up -d --build
```

| सर्विस               | पोर्ट   | उद्देश्य                                                             |
| --------------------- | ------ | ------------------------------------------------------------------- |
| `mish`            | `9543` | API + वेब क्लाइंट (Rust कोर साथ में शामिल)                            |
| `mish-site`       | `3300` | लैंडिंग पेज + डॉक्स (मानक 3000; `MISH_SITE_PORT` से बदलें) |
| `docker-socket-proxy` | —      | सिर्फ़-GET Docker API एक्सेस (वैकल्पिक, सिर्फ़ Docker व्यू के लिए)            |

होस्ट फ़ाइल सिस्टम रीड-ओनली bind-mount किए जाते हैं, ऐप सिर्फ़ `CAP_DAC_READ_SEARCH` के साथ बिना
विशेषाधिकार वाले यूज़र के रूप में चलता है, और यह कभी भी `docker.sock` को सीधे माउंट नहीं करता। ऐप पोर्ट
डिफ़ॉल्ट रूप से loopback पर पब्लिश होता है। कंटेनर `0.0.0.0:9543` पर बाइंड होता है ताकि Docker पोर्ट फ़ॉरवर्ड कर सके; अगर
`MISH_AUTH_TOKEN` सेट नहीं है, तो `/data/auth-token` में एक टोकन जनरेट होता है। इसे
`docker compose exec mish cat /data/auth-token` से पढ़ें।

`docker-socket-proxy` और `mish-site` वैकल्पिक हैं। प्रॉक्सी सिर्फ़ Docker व्यू को डेटा देता है; इसे हटाने के लिए
सर्विस हटाएँ, `MISH_DOCKER=false` सेट करें, और `mish` से `DOCKER_HOST` और `depends_on` हटा दें।
rootless Podman या Docker पर `/var/run/docker.sock` नहीं होता, इसलिए Docker व्यू हर हाल में
उपलब्ध नहीं होते। `mish-site` सिर्फ़ ये डॉक्स दिखाता है।

LAN एक्सेस के लिए `MISH_PUBLISH_ADDR=0.0.0.0`, `MISH_BIND=0.0.0.0:9543`, एक मज़बूत
`MISH_AUTH_TOKEN` और `MISH_ALLOWED_HOSTS` सेट करें; देखें [सुरक्षा](/hi/security/)।

## Portainer

`deploy/compose/portainer-stack.yml` इस्तेमाल करें: **Stacks → Add stack → paste/upload → set environment
variables → Deploy**। `MISH_PORT`, `MISH_SITE_PORT`, `HOST_MOUNT`, `MISH_ROOTS`, `MISH_AUTH_TOKEN`,
`MISH_ALLOWED_HOSTS` और `DOCKER_HOST` के लिए
`deploy/compose/.env.example` देखें।

## CLI बाइनरी

हर [GitHub रिलीज़](https://github.com/Roobyx/mish/releases/latest) में `amd64` और `arm64` के लिए स्टैटिक Linux
बाइनरी (musl) `.sha256` चेकसम के साथ होती हैं: वही बिल्ड जो Docker इमेज चलाती है।
`mish-<version>-linux-<arch>.tar.gz` डाउनलोड करें, `sha256sum -c` से जाँचें, एक्सट्रैक्ट करें और
`mish` को अपने `PATH` में रखें। यह अपने आप में स्कैन, TUI और डेमन चलाता है; देखें [CLI](/hi/cli/)।

बाइनरी वेब UI नहीं दिखाती। उसके लिए देखें [कंटेनर के बिना](#कंटेनर-के-बिना)।

## कंटेनर के बिना

पोर्ट 9543 पर वेब UI, Bun API सर्वर और बिल्ड किया हुआ वेब क्लाइंट मिलकर है; सर्वर `mish` डेमन की
निगरानी करता है। 1.21.3 के बाद की रिलीज़ दोनों को `mish-web-<version>.tar.gz` के रूप में देती हैं (`server/`, `web/`
और `package.json`; सभी आर्किटेक्चर के लिए एक ही आर्काइव)। इसे एक्सट्रैक्ट करें,
[Bun](https://bun.sh) इंस्टॉल करें, और सर्वर शुरू करें:

```bash
mkdir -p /opt/mish && tar -xzf mish-web-<version>.tar.gz -C /opt/mish --strip-components=1
MISH_DATA_DIR=/var/lib/mish \
MISH_ROOTS=/ \
MISH_CORE_BIN=/usr/local/bin/mish \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR=/opt/mish/web \
bun run /opt/mish/server/index.js
```

`MISH_WEB_DIR` के बिना सर्वर API का जवाब देता है, पर कोई UI नहीं दिखाता। README में एक systemd यूनिट
और समस्या निवारण की सूची है।

## सोर्स से

```bash
# Rust core + CLI
cargo build --workspace --release

# TypeScript (Bun workspaces)
bun install
bun run --filter '*' build
```

कोर डेमन और सर्वर चलाएँ:

```bash
mish daemon --socket /tmp/mish.sock --data-dir ./data
MISH_ROOTS=/var/data \
MISH_DATA_DIR="$PWD/data" \
MISH_AUTH_TOKEN="$(openssl rand -hex 32)" \
MISH_CORE_SOCKET=/tmp/mish.sock \
MISH_WEB_DIR="$PWD/apps/web/dist" \
bun run --filter '@mish/server' start
```

`MISH_ROOTS` ज़रूरी है: इसके बिना डेमन हर स्कैन अस्वीकार कर देता है। अगर सर्वर किसी
non-loopback पते पर बाइंड होता है, तो उसे `MISH_AUTH_TOKEN` भी चाहिए। वेब UI `MISH_WEB_DIR` से ही दिखता है;
इसके बिना सिर्फ़ API उपलब्ध रहता है।

## अनुमतियाँ

कोर को स्कैन किए जाने वाले फ़ाइल सिस्टम पर व्यापक **पढ़ने** की अनुमति चाहिए। इसे root के बजाय
`CAP_DAC_READ_SEARCH` वाले बिना विशेषाधिकार वाले यूज़र के रूप में चलाना बेहतर है। Docker इंटीग्रेशन को इसके अलावा
Docker API तक पहुँच चाहिए; सिर्फ़-GET सॉकेट प्रॉक्सी इस्तेमाल करें।
