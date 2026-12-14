---
title: CLI संदर्भ
description: mish की सभी कमांड, JSON-फ़र्स्ट और रीड-ओनली।
---

हर कमांड `--json` स्वीकार करती है और stdout पर एक JSON ऑब्जेक्ट लिखती है। ग्लोबल फ़्लैग: `--data-dir`,
`--snapshot`।

| कमांड                        | उद्देश्य                                                                                                                           |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`      | पाथ स्कैन और इंडेक्स करें (`--incremental`, `--one-file-system`, `--follow-symlinks`, `--exclude <glob>`, `--apparent`, `--threads N`) |
| `mish daemon`              | Unix-सॉकेट JSON-RPC डेमन चलाएँ (`--socket`, `--data-dir`)                                                                    |
| `mish ls [path]`           | चाइल्ड एंट्री की सूची (`--sort`, `--limit`)                                                                                               |
| `mish du [path]`           | सबट्री के आकार (`--depth`, `--apparent`)                                                                                           |
| `mish top [path]`          | सबसे बड़ी एंट्री (`-n`, `--kind`, `--metric alloc\|apparent\|items`)                                                               |
| `mish find [path]`         | `--size`, `--mtime`, `--ext`, `--owner`, `--dupe` से फ़िल्टर करें                                                                       |
| `mish tree [path]`         | पदानुक्रम प्रिंट करें (`--depth`)                                                                                                   |
| `mish tui [path]`          | चाइल्ड एंट्री को आकार वाले बार के रूप में ब्राउज़ करें (`--limit`, `--metric`, `--sort`)                                                                   |
| `mish ext [path]`          | एक्सटेंशन के हिसाब से ब्योरा                                                                                                               |
| `mish diff <a> <b>`        | स्नैपशॉट के बीच बढ़त/घटत                                                                                                   |
| `mish docker`              | कंटेनर, आकार, माउंट (`--stats`)                                                                                             |
| `mish export <snap>`       | एक्सपोर्ट (`--format csv\|json`)                                                                                                     |
| `mish snapshots`           | `list`, `delete <id>`, `gc --keep N`                                                                                              |
| `mish config`              | `get`, `set <key> <value>`                                                                                                        |
| `mish completions <shell>` | शेल कंप्लीशन                                                                                                                 |

## मीट्रिक

- **आवंटित** (`sizeAlloc`) — असल में इस्तेमाल हुए ब्लॉक (`st_blocks * 512`); यही डिफ़ॉल्ट है।
- **प्रकट** (`sizeApparent`) — फ़ाइल का तार्किक आकार।

हार्डलिंक वाली फ़ाइलें आवंटित कुल में एक ही बार गिनी जाती हैं; sparse फ़ाइलें दोनों मीट्रिक बताती हैं।

## टर्मिनल व्यू

`mish tui [path]` इंटरैक्टिव टर्मिनल व्यू है: यह किसी पाथ की चाइल्ड एंट्री को आकार वाले बार के रूप में
दिखाता है और एक बार में एक लाइन कमांड पढ़ता है, इसलिए यह SSH पर, पाइप के अंदर और बिना termios लेयर वाले
टर्मिनल पर भी काम करता है। खाली लाइन अगले पेज पर ले जाती है; सिर्फ़ एक संख्या उस चाइल्ड को खोलती है।

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

`--json` एक पेज JSON के रूप में देकर बाहर निकल जाता है, इसलिए इसी व्यू को स्क्रिप्ट में भी इस्तेमाल किया जा सकता है।

## उदाहरण

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
