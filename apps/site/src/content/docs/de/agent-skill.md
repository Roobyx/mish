---
title: Agent-Skill
description: mish sicher aus einem KI-Agenten steuern — JSON-first und schreibgeschützt.
---

`skills/mish/` ist ein vollwertiger Skill, mit dem Agenten die Speicherbelegung sicher untersuchen können.

## Wann einsetzen

- Eine Festplatte ist voll oder fast voll.
- „Was belegt Speicher unter `/var`?“
- Docker-Speicherprüfungen (Größen und Einhängepunkte von Containern, Images und Volumes).
- Große, alte (veraltete) Dateien als Kandidaten zum Aufräumen.

## Grundlegender Ablauf

```bash
mish scan /var --json
mish du /var --depth 3 --json
mish top /var -n 50 --json
mish find /var --size +1G --mtime -180d --json
mish docker --json
```

Übergeben Sie immer `--json`, wenn die Ausgabe in einen weiteren Schritt einfließt. In der
`reference.md` des Skills finden Sie jeden Befehl und Endpunkt, in `examples.md` Rezepte für
typische Aufgaben.

## Sicherheit

- **Schreibgeschützt.** mish löscht oder verschiebt niemals Dateien und bietet keine destruktive
  Operation an.
- Führen Sie niemals destruktive Aufräumbefehle (`rm`, `docker prune`) auf Basis der Ergebnisse aus,
  ohne ausdrückliche Bestätigung durch einen Menschen. Melden Sie Kandidaten; handeln soll ein Mensch.
- Respektieren Sie konfigurierte Ausschlüsse und indexierte Startpfade.
