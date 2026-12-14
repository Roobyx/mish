---
title: आर्किटेक्चर
description: Rust कोर, TypeScript सर्वर, और इंडेक्स फ़ॉर्मैट।
---

mish एक वर्ज़न वाली प्रोसेस सीमा पर बँटा हुआ है।

| कंपोनेंट            | भाषा                     | ज़िम्मेदारी                                                       |
| -------------------- | ---------------------------- | -------------------------------------------------------------------- |
| `mish-core`      | Rust                         | स्कैनर, इंडेक्स (स्नैपशॉट + कॉलम), क्वेरी इंजन, Docker कलेक्टर |
| `mish-cli`       | Rust                         | `mish` बाइनरी और UDS JSON-RPC `daemon`                      |
| `mish-ipc`       | Rust                         | प्रोटोकॉल टाइप — सच्चाई का एकमात्र स्रोत                          |
| `apps/server`        | TypeScript (Bun + Hono)      | REST/SSE, ऑर्केस्ट्रेशन, स्टैटिक सर्विंग                              |
| `apps/web`           | TypeScript (Svelte 5 + Vite) | ट्रीमैप और सभी विज़ुअलाइज़ेशन                                       |
| `packages/api-types` | TypeScript                   | `mish-ipc` से मेल खाते साझा वायर टाइप                           |

## इंडेक्स फ़ॉर्मैट (v1)

स्नैपशॉट एक डायरेक्टरी है:

```
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = index (pre-order)
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

नोड प्री-ऑर्डर में लिखे जाते हैं, इसलिए हर सबट्री id की एक लगातार रेंज होती है। `subtree_size` की
गणना स्कैन के दौरान वापस ऊपर लौटते समय होती है। फ़ॉर्मैट वर्ज़न वाला है; लेआउट में कोई भी बदलाव
`FORMAT_VERSION` बढ़ा देता है।

## डेटा का प्रवाह

```
scan → pre-order nodes → snapshot → query engine (mmap) → JSON-RPC → REST/SSE → browser
```

सर्वर Unix सॉकेट के ज़रिए कोर डेमन की निगरानी करता है और SSE के ज़रिए ब्राउज़र तक प्रगति पहुँचाता है।
