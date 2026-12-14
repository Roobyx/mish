---
title: Skill para agentes
description: Use o mish com segurança a partir de um agente de IA — JSON em primeiro lugar e somente leitura.
---

`skills/mish/` é uma Skill de primeira classe que permite que agentes investiguem o uso de disco com segurança.

## Quando usar

- Um disco está cheio ou quase cheio.
- "O que está ocupando espaço em `/var`?"
- Auditorias de disco do Docker (tamanhos e montagens de contêineres, imagens e volumes).
- Arquivos grandes e antigos (obsoletos) como candidatos à limpeza.

## Fluxo de trabalho principal

```bash
mish scan /var --json
mish du /var --depth 3 --json
mish top /var -n 50 --json
mish find /var --size +1G --mtime -180d --json
mish docker --json
```

Sempre passe `--json` quando a saída alimentar outra etapa. Consulte o `reference.md` da skill para
todos os comandos e endpoints, e o `examples.md` para receitas de tarefas.

## Segurança

- **Somente leitura.** O mish nunca exclui nem move arquivos e não expõe nenhuma operação destrutiva.
- Nunca execute uma limpeza destrutiva (`rm`, `docker prune`) a partir dos resultados sem confirmação
  explícita de uma pessoa. Relate os candidatos; deixe que uma pessoa aja.
- Respeite as exclusões configuradas e as raízes indexadas.
