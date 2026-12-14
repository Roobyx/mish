---
title: CLI حوالہ
description: mish کی کمانڈز، JSON پر مبنی اور صرف پڑھنے کے لیے۔
---

ہر کمانڈ `--json` قبول کرتی ہے اور stdout پر ایک JSON آبجیکٹ لکھتی ہے۔ عمومی فلیگز: `--data-dir`،
`--snapshot`۔

| کمانڈ                          | مقصد                                                                                                                                         |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `mish scan <path...>`          | پاتھس کو اسکین اور انڈیکس کریں (`--incremental`، `--one-file-system`، `--follow-symlinks`، `--exclude <glob>`، `--apparent`، `--threads N`) |
| `mish daemon`                  | Unix ساکٹ والا JSON-RPC ڈیمن چلائیں (`--socket`، `--data-dir`)                                                                              |
| `mish ls [path]`               | ذیلی اندراجات کی فہرست (`--sort`، `--limit`)                                                                                                 |
| `mish du [path]`               | سب ٹری کے سائز (`--depth`، `--apparent`)                                                                                                     |
| `mish top [path]`              | سب سے بڑے اندراجات (`-n`، `--kind`، `--metric alloc\|apparent\|items`)                                                                       |
| `mish find [path]`             | `--size`، `--mtime`، `--ext`، `--owner`، `--dupe` کے لحاظ سے فلٹر کریں                                                                       |
| `mish tree [path]`             | درجہ بندی پرنٹ کریں (`--depth`)                                                                                                              |
| `mish tui [path]`              | ذیلی اندراجات کو سائز والی بارز کی صورت میں براؤز کریں (`--limit`، `--metric`، `--sort`)                                                     |
| `mish ext [path]`              | ایکسٹینشن کے لحاظ سے تفصیل                                                                                                                   |
| `mish diff <a> <b>`            | اسنیپ شاٹس کے درمیان اضافہ/کمی                                                                                                               |
| `mish docker`                  | کنٹینرز، سائز، ماؤنٹس (`--stats`)                                                                                                            |
| `mish export <snap>`           | برآمد کریں (`--format csv\|json`)                                                                                                            |
| `mish snapshots`               | `list`، `delete <id>`، `gc --keep N`                                                                                                         |
| `mish config`                  | `get`، `set <key> <value>`                                                                                                                   |
| `mish completions <shell>`     | شیل کمپلیشنز                                                                                                                                 |

## پیمانے

- **مختص** (`sizeAlloc`) — اصل میں استعمال ہونے والے بلاکس (`st_blocks * 512`)؛ یہ طے شدہ ہے۔
- **ظاہری** (`sizeApparent`) — فائل کا منطقی سائز۔

ہارڈ لنک شدہ فائلیں مختص کل میں ایک ہی بار گنی جاتی ہیں؛ اسپارس فائلیں دونوں پیمانے رپورٹ کرتی ہیں۔

## ٹرمینل منظر

`mish tui [path]` انٹرایکٹو ٹرمینل منظر ہے: یہ کسی پاتھ کے ذیلی اندراجات کو سائز والی بارز کی صورت
میں دکھاتا ہے اور ایک وقت میں ایک لائن کی کمانڈ پڑھتا ہے، اس لیے یہ SSH پر، پائپ کے اندر، اور termios
لیئر کے بغیر والے ٹرمینلز پر بھی کام کرتا ہے۔ خالی لائن اگلا صفحہ دکھاتی ہے؛ صرف ایک نمبر اسی ذیلی اندراج کو کھولتا ہے۔

```text
<enter> | j   page down        k        page up
u | ..        go to the parent g        go to the snapshot root
o | <n>       open child n     s        cycle the sort order
m             cycle the metric + | -    wider / narrower bars
q             quit
```

`--json` ایک صفحہ JSON کی صورت میں دے کر باہر نکل جاتا ہے، اس لیے یہی منظر اسکرپٹ میں بھی استعمال ہو سکتا ہے۔

## مثالیں

```bash
mish scan / --json
mish top / -n 25 --metric alloc --json
mish find / --size +1G --mtime -180d --json
mish diff <older> <newer> --json
mish snapshots gc --keep 3 --json
```
