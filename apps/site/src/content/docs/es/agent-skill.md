---
title: Skill para agentes
description: Controle mish de forma segura desde un agente de IA, con JSON primero y en solo lectura.
---

`skills/mish/` es una Skill de primera clase que permite a los agentes investigar el uso del disco de
forma segura.

## Cuándo usarla

- Un disco está lleno o casi lleno.
- "¿Qué está ocupando espacio en `/var`?"
- Auditorías de disco de Docker (tamaños y montajes de contenedores, imágenes y volúmenes).
- Archivos grandes y antiguos (obsoletos) como candidatos para limpieza.

## Flujo de trabajo principal

```bash
mish scan /var --json
mish du /var --depth 3 --json
mish top /var -n 50 --json
mish find /var --size +1G --mtime -180d --json
mish docker --json
```

Pase siempre `--json` cuando la salida alimente otro paso. Consulte `reference.md` de la skill para
ver cada comando y endpoint, y `examples.md` para recetas de tareas.

## Seguridad

- **Solo lectura.** mish nunca elimina ni mueve archivos, y no expone ninguna operación destructiva.
- Nunca ejecute una limpieza destructiva (`rm`, `docker prune`) a partir de los resultados sin la
  confirmación explícita de una persona. Informe los candidatos; deje que una persona actúe.
- Respete las exclusiones configuradas y las raíces indexadas.
