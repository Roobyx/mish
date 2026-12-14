---
title: مرجع CLI
description: أوامر mish، بنهج JSON أولًا وللقراءة فقط.
---

يقبل كل أمر الخيار `--json` ويكتب كائن JSON واحدًا إلى stdout. الخيارات العامة: `--data-dir`،
`--snapshot`.

| الأمر                          | الغرض                                                                                                                             |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`      | فحص المسارات وفهرستها (`--incremental`، `--one-file-system`، `--follow-symlinks`، `--exclude <glob>`، `--apparent`، `--threads N`) |
| `mish daemon`              | تشغيل البرنامج الخفي JSON-RPC عبر مقبس Unix (`--socket`، `--data-dir`)                                                            |
| `mish ls [path]`           | سرد العناصر الأبناء (`--sort`، `--limit`)                                                                                         |
| `mish du [path]`           | أحجام الأشجار الفرعية (`--depth`، `--apparent`)                                                                                    |
| `mish top [path]`          | أكبر الإدخالات (`-n`، `--kind`، `--metric alloc\|apparent\|items`)                                                                 |
| `mish find [path]`         | التصفية حسب `--size`، `--mtime`، `--ext`، `--owner`، `--dupe`                                                                      |
| `mish tree [path]`         | طباعة التسلسل الهرمي (`--depth`)                                                                                                  |
| `mish tui [path]`          | تصفح العناصر الأبناء أعمدةً بحسب الحجم (`--limit`، `--metric`، `--sort`)                                                          |
| `mish ext [path]`          | التفصيل حسب الامتداد                                                                                                              |
| `mish diff <a> <b>`        | النمو أو الانكماش بين اللقطات                                                                                                     |
| `mish docker`              | الحاويات، والأحجام، ونقاط التركيب (`--stats`)                                                                                     |
| `mish export <snap>`       | التصدير (`--format csv\|json`)                                                                                                    |
| `mish snapshots`           | `list`، `delete <id>`، `gc --keep N`                                                                                              |
| `mish config`              | `get`، `set <key> <value>`                                                                                                        |
| `mish completions <shell>` | الإكمال التلقائي للصدفة                                                                                                           |

## المقاييس

- **allocated** (`sizeAlloc`) — الكتل المستهلكة فعليًا (`st_blocks * 512`)؛ وهو الافتراضي.
- **apparent** (`sizeApparent`) — الحجم المنطقي للملف.

تُحسب الملفات ذات الروابط الصلبة مرة واحدة في إجماليات الحجم المخصص؛ وتُبلغ الملفات المتفرقة عن المقياسين كليهما.

## عرض الطرفية

`mish tui [path]` هو عرض الطرفية التفاعلي: يعرض العناصر الأبناء لمسار ما على شكل
أعمدة بحسب الحجم، ويقرأ أمرًا من سطر واحد في كل مرة، لذا يعمل عبر SSH وداخل أنبوب وعلى
الطرفيات التي تفتقر إلى طبقة termios. السطر الفارغ ينتقل صفحة إلى الأسفل؛ والرقم وحده يفتح العنصر الابن المقابل.

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

يُخرج `--json` صفحة واحدة بصيغة JSON ثم ينتهي، لذا يمكن استخدام العرض نفسه في السكربتات.

## أمثلة

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
