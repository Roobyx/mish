---
title: Visão geral
description: O que o mish indexa, como um instantâneo é armazenado e por onde começar.
---

O mish responde a uma pergunta: para onde foi o espaço em disco? Ele varre um sistema de arquivos e gera um
instantâneo imutável, serve um cliente web interativo a partir de um daemon headless e expõe o mesmo
índice por meio de uma CLI com JSON em primeiro lugar.

## Comece aqui

- [Primeiros passos](/pt-br/getting-started/): execute a stack do compose, varra um caminho, abra o mapa.
- [Instalação](/pt-br/installation/): compose, Portainer e a partir do código-fonte.
- [Guia da interface web](/pt-br/web-ui/): todas as visualizações, modos de cor e detalhamentos.

## O que é um instantâneo

Um instantâneo é um diretório de arquivos simples, não um banco de dados. As consultas o leem; elas nunca percorrem o
sistema de arquivos novamente.

Ele contém quatro arquivos simples:

- `manifest.json`: metadados, estatísticas, a tabela de extensões e os erros da varredura.
- `nodes.bin`: registros de nós de tamanho fixo, com o índice em pré-ordem como id.
- `names.bin`: nomes concatenados.
- `subtree.bin`: um tamanho de subárvore u32 por nó.

Os nós são emitidos em pré-ordem, então cada subárvore é um intervalo contíguo de ids. `subtree_size` é
calculado no caminho de volta durante a varredura. Essa única coluna faz do total de uma pasta uma só leitura.

## O restante da documentação

- [Arquitetura](/pt-br/architecture/): a fronteira entre processos, o formato do índice e o fluxo de dados.
- [CLI](/pt-br/cli/): todos os comandos, o contrato JSON e a visualização no terminal.
- [API](/pt-br/api/): endpoints REST e SSE para o cliente web.
- [Docker](/pt-br/docker/): o que é coletado e como manter o socket somente leitura.
- [Configuração](/pt-br/configuration/): variáveis de ambiente e padrões.
- [Segurança](/pt-br/security/): garantias de somente leitura, permissões e exposição na rede.
- [Solução de problemas](/pt-br/troubleshooting/): os modos de falha e o que verificar primeiro.
