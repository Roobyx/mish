---
title: البنية
description: نواة Rust، وخادم TypeScript، وصيغة الفهرس.
---

ينقسم mish عند حدّ بين العمليات ذي إصدارات.

| المكوّن              | اللغة                        | المسؤولية                                                            |
| -------------------- | ---------------------------- | -------------------------------------------------------------------- |
| `mish-core`      | Rust                         | الماسح، والفهرس (اللقطات + الأعمدة)، ومحرك الاستعلام، ومُجمِّع Docker |
| `mish-cli`       | Rust                         | الملف التنفيذي `mish` والبرنامج الخفي `daemon` بـ JSON-RPC عبر UDS |
| `mish-ipc`       | Rust                         | أنواع البروتوكول — المصدر الوحيد للحقيقة                             |
| `apps/server`        | TypeScript (Bun + Hono)      | REST/SSE، والتنسيق، وتقديم الملفات الثابتة                           |
| `apps/web`           | TypeScript (Svelte 5 + Vite) | الخريطة الشجرية وكل التمثيلات المرئية                                |
| `packages/api-types` | TypeScript                   | أنواع بيانات منقولة مشتركة تطابق `mish-ipc`                      |

## صيغة الفهرس (v1)

اللقطة مجلد:

```
snapshots/<id>/
  manifest.json   # metadata, stats, extension table, errors
  nodes.bin       # fixed-size node records; id = index (pre-order)
  names.bin       # concatenated names
  subtree.bin     # u32 subtree size per node
```

تُكتب العقد بالترتيب المسبق، لذا فكل شجرة فرعية نطاق متصل من المعرّفات. ويُحسب `subtree_size`
أثناء الصعود في أثناء الفحص. الصيغة ذات إصدارات؛ وأي تغيير في التخطيط يرفع
`FORMAT_VERSION`.

## تدفق البيانات

```
scan → pre-order nodes → snapshot → query engine (mmap) → JSON-RPC → REST/SSE → browser
```

يشرف الخادم على البرنامج الخفي للنواة عبر مقبس Unix، وينقل التقدم إلى المتصفحات عبر SSE.
