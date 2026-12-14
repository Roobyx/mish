---
title: آرکیٹیکچر
description: Rust کور، TypeScript سرور، اور انڈیکس فارمیٹ۔
---

mish ایک ورژن شدہ پروسیس باؤنڈری پر تقسیم ہے۔

| جزو                  | زبان                         | ذمہ داری                                                              |
| -------------------- | ---------------------------- | -------------------------------------------------------------------- |
| `mish-core`          | Rust                         | اسکینر، انڈیکس (اسنیپ شاٹس + کالمز)، کوئری انجن، Docker کلیکٹر       |
| `mish-cli`           | Rust                         | `mish` بائنری اور UDS JSON-RPC `daemon`                              |
| `mish-ipc`           | Rust                         | پروٹوکول ٹائپس — سچائی کا واحد ماخذ                                  |
| `apps/server`        | TypeScript (Bun + Hono)      | REST/SSE، آرکیسٹریشن، اسٹیٹک فائلیں فراہم کرنا                      |
| `apps/web`           | TypeScript (Svelte 5 + Vite) | ٹری میپ اور تمام ویژولائزیشنز                                        |
| `packages/api-types` | TypeScript                   | `mish-ipc` کا عکس مشترکہ وائر ٹائپس                                  |

## انڈیکس فارمیٹ (v1)

ایک اسنیپ شاٹ ایک ڈائریکٹری ہے:

```
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = index (pre-order)
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

نوڈز پری آرڈر میں جاری ہوتے ہیں، اس لیے ہر سب ٹری ids کی ایک مسلسل رینج ہوتی ہے۔ `subtree_size`
اسکین کے دوران واپسی پر اوپر جاتے ہوئے حساب ہوتا ہے۔ فارمیٹ ورژن شدہ ہے؛ لے آؤٹ میں کوئی بھی تبدیلی
`FORMAT_VERSION` بڑھا دیتی ہے۔

## ڈیٹا کا بہاؤ

```
scan → pre-order nodes → snapshot → query engine (mmap) → JSON-RPC → REST/SSE → browser
```

سرور Unix ساکٹ کے ذریعے کور ڈیمن کی نگرانی کرتا ہے اور پیش رفت SSE کے ذریعے براؤزرز تک پہنچاتا ہے۔
