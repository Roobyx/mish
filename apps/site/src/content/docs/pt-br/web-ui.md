---
title: Guia da interface web
description: Todas as visualizações, modos de cor, detalhamento, pesquisa e exportação.
---

O cliente web é renderizado a partir de um único instantâneo e mantém todas as visualizações ligadas à mesma seleção.

## Visualizações

- **Unidades** — a visualização padrão. Um cartão por sistema de arquivos do host montado no contêiner: uma
  barra de uso com o espaço livre e usado, o tipo do sistema de arquivos, o tamanho e a idade do instantâneo mais recente,
  e as ações Abrir/Varrer. Cada cartão varre apenas o próprio sistema de arquivos.
- **Mapa de árvore** — retângulos em formato quase quadrado; área = tamanho, aninhamento = hierarquia. Clique para detalhar,
  use a trilha de navegação para afastar e passe o mouse para ver uma dica.
- **Explosão solar / Pingente / Bolhas** — leituras radial, empilhada e agrupada da mesma hierarquia.
- **Barras** — as 25 maiores entradas, alternando entre alocado e aparente.
- **Histograma** — quantidade de arquivos e volume de tamanho por faixa de tamanho.
- **Extensões / Idade / Proprietários** — detalhamentos agregados com barras proporcionais.
- **Docker** — cartões de contêineres, uma tabela de montagens e estatísticas ao vivo de CPU/memória.
- **Duplicatas** — arquivos com metadados idênticos, ordenados pelo espaço desperdiçado.
- **Diferenças** — escolha um instantâneo de referência e veja os caminhos que cresceram, diminuíram, foram adicionados ou removidos.

## Painel da árvore

O painel ao lado do gráfico é uma árvore do instantâneo inteiro, sempre enraizada na raiz em que a varredura
começou — não na pasta em que você entrou —, então o caminho percorrido fica sempre visível e
a linha do escopo atual fica destacada. As pastas se expandem pela seta; as linhas trazem um ícone de
arquivo/pasta (os ícones de arquivo são coloridos por extensão) em vez de uma coluna de tipo, e podem ser classificadas por
nome, alocado, aparente ou quantidade de itens.

## Estatísticas da unidade

O cabeçalho do painel do gráfico mostra o sistema de arquivos do instantâneo selecionado: uma pequena barra de uso com o espaço livre, o total
e a porcentagem usada, para que um mapa de árvore possa ser lido em relação à unidade de onde veio.

## Modos de cor

O mapa de árvore pode ser colorido por **extensão** ou por **tamanho**. As sobreposições de montagens/contêineres têm rótulos, para que bind
mounts e volumes sejam inconfundíveis.

## Pesquisa e exportação

O painel de pesquisa filtra a subárvore atual por nome, extensão, tipo e faixa de tamanho. **Exportar**
baixa a subárvore como CSV ou JSON.

## Estado compartilhável

A visualização ativa, o escopo, o modo de cor e o termo de pesquisa são codificados no hash da URL
(`#view=icicle&scope=12&color=ext&q=log`), então qualquer visualização pode ser compartilhada por link.
