// Brazilian Portuguese landing strings.
import type { Translation } from "../types.js";
import type en from "./en.js";

const ptBr: Translation<typeof en> = {
  meta: {
    title: "mish — analisador de espaço em disco para servidores Linux",
    description:
      "Varra um sistema de arquivos uma vez e explore-o como um mapa de árvore interativo no navegador. Somente leitura, integrado ao Docker, com JSON em primeiro lugar e feito para servidores.",
  },
  skipLink: "Pular para o conteúdo",
  language: {
    label: "Idioma",
    menuLabel: "Escolha um idioma",
  },
  header: {
    homeLabel: "mish, início",
    primaryNav: "Principal",
    mobileNav: "Celular",
    nav: {
      why: "Por quê",
      how: "Como",
      views: "Visualizações",
      docs: "Docs",
    },
    getStarted: "Começar",
    menu: "Menu",
  },
  copy: {
    button: "Copiar",
    copied: "Copiado",
    copiedStatus: "Copiado para a área de transferência.",
    failed: "Selecione e copie",
    failedStatus: "Falha ao copiar. Selecione o comando e copie manualmente.",
  },
  hero: {
    title: "Para onde foi o espaço em disco?",
    lede: "Um analisador de espaço em disco somente leitura. Indexe um sistema de arquivos uma vez e percorra-o no navegador; a área corresponde aos bytes alocados, então a maior pasta é o maior bloco.",
    ctaDocker: "Executar com Docker",
    ctaViews: "Ver as visualizações",
    trust: "Somente leitura por design. {license}.",
    factsLabel: "Propriedades",
    facts: {
      folderSizes: { label: "tamanhos de pasta", note: "uma leitura de coluna" },
      scanMemory: { label: "memória da varredura", note: "gravada em fluxo no disco" },
      telemetry: { label: "chamadas de telemetria", note: "offline por padrão" },
    },
  },
  map: {
    crumbsLabel: "Caminho no instantâneo",
    root: "instantâneo",
    sampleTag: "Instantâneo de exemplo",
    path: "Caminho",
    allocated: "Alocado",
    items: "Itens",
    canvasLabel: "Mapa de árvore do instantâneo de exemplo",
    legendLabel: "Legenda de cores",
    hint: "Abra um bloco para detalhar.",
    back: "Subir um nível",
    caption:
      "Um mapa funcional de um instantâneo de exemplo. O cliente usa a mesma regra: a área corresponde aos bytes alocados.",
    blockOpen: "{name} {size}, {items} itens. Abrir {path}.",
    blockSelect: "{name} {size}, {items} itens. Selecionar {path}.",
    selected: "{path} selecionado, {size}. Sem detalhamento adicional neste exemplo.",
    opened: "{path} aberto. {count} entradas.",
    kinds: {
      containers: "Contêineres",
      volumes: "Volumes",
      images: "Imagens",
      cache: "Cache",
      logs: "Logs",
      system: "Sistema",
      home: "Home",
      data: "Dados",
      other: "Outros",
    },
  },
  statement: {
    titleLine1: "Área é bytes.",
    titleLine2: "Nada mais.",
    body1:
      "Uma pasta com o dobro do tamanho ocupa o dobro da área. Nada de gráficos de pizza que favorecem pastas pequenas, nem listas dos dez maiores que escondem a cauda longa.",
    body2:
      "O mapa é o índice desenhado. Leia um bloco de relance ou abra-o e continue explorando. Os números nunca saem da árvore.",
  },
  howItWorks: {
    title: "Varra uma vez. E pare de esperar.",
    lede: "O scanner é um fluxo. O índice é um conjunto de arquivos simples. Consultas são leituras, não novas varreduras.",
    artifactLabel: "Artefato: {title}",
    more: "Ler sobre a arquitetura",
    steps: {
      scan: {
        title: "Varrer",
        copy: "O scanner percorre a árvore em pré-ordem e grava os registros de nós em fluxo no disco. A memória acompanha a profundidade, não o número de arquivos. Arquivos com hardlinks são contados uma única vez.",
      },
      index: {
        title: "Indexar",
        copy: "Um instantâneo são quatro arquivos simples: um manifesto, registros de nós de tamanho fixo, nomes concatenados e uma coluna de tamanho de subárvore. O total de uma pasta é uma leitura, não uma consulta recursiva.",
      },
      explore: {
        title: "Explorar",
        copy: "O daemon entrega blocos com profundidade limitada por um socket Unix. O navegador recebe os retângulos que consegue desenhar, nunca cinquenta milhões de linhas. Todo comando e endpoint fala JSON.",
      },
    },
  },
  views: {
    title: "O mesmo instantâneo, lido de seis formas.",
    lede: "Todas as visualizações compartilham a mesma seleção. Mude o escopo em uma e as outras acompanham. Nenhuma visualização recarrega a árvore.",
    tabsLabel: "Visualizações",
    sampleMeta: "Instantâneo de exemplo, {size}",
    guide: "Guia da interface web",
    also: "Também no cliente: histograma, detalhamento por extensão, idade e proprietário, candidatos a duplicata e diferenças entre instantâneos.",
    itemCount: "{count} itens",
    /** Upper case. */
    barsHeading: "6 MAIORES POR ALOCADO",
    /** Upper case. */
    containersHeading: "CONTÊINERES",
    /** Upper case. */
    sample: "EXEMPLO",
    items: {
      treemap: {
        name: "Mapa de árvore",
        blurb:
          "A área corresponde aos bytes alocados. Clique em um bloco para detalhar; a trilha de navegação leva de volta.",
      },
      sunburst: {
        name: "Explosão solar",
        blurb:
          "A mesma hierarquia em um eixo radial. A profundidade se lê de relance; os tamanhos exatos, não.",
      },
      icicle: {
        name: "Pingente",
        blurb:
          "Uma linha por nível de profundidade, então um caminho se lê como uma linha reta da raiz até o arquivo.",
      },
      bubble: {
        name: "Bolhas",
        blurb:
          "Círculos agrupados para as maiores entradas. Uma leitura rápida do que domina a árvore.",
      },
      bars: {
        name: "Barras",
        blurb: "As 25 maiores entradas, em ordem. Alterne entre tamanho alocado e aparente.",
      },
      docker: {
        name: "Docker",
        blurb:
          "Tamanhos de contêineres, imagens e volumes, com CPU e memória ao vivo de um socket somente GET.",
      },
    },
  },
  metrics: {
    /** Upper case. Short label before a CPU percentage. */
    cpu: "CPU {value}",
    /** Upper case. Short label before a memory size. */
    mem: "MEM {value}",
  },
  docker: {
    title: "As maiores pastas estão dentro dos contêineres.",
    body1:
      "O mish lê os tamanhos de contêineres, imagens e volumes pela API do Docker Engine e associa as montagens ao instantâneo. Um volume deixa de ser um número misterioso no mapa de árvore.",
    body2:
      "O socket é somente GET, por meio de um proxy. O app nunca recebe acesso de escrita ao Docker, e as visualizações do Docker indicam indisponibilidade quando não há socket. Todo o resto continua funcionando.",
    tag: "Somente GET",
    link: "Integração com Docker",
    cardLabel: "Visualização de contêineres de exemplo",
    cardTitle: "Contêineres",
    cardTag: "Exemplo",
    noMounts: "nenhuma",
  },
  install: {
    title: "Três comandos. Depois é só abrir o mapa.",
    lede: "O arquivo compose compila o núcleo em Rust, a API e o cliente web, monta o host como somente leitura e inicia um proxy do Docker somente GET.",
    requirements: {
      os: {
        label: "SO",
        value: "Linux. O scanner portátil compila no macOS e no Windows.",
      },
      runtime: { label: "Runtime", value: "Docker Engine com Compose v2." },
      access: {
        label: "Acesso",
        value: "Root ou CAP_DAC_READ_SEARCH para varrer o sistema de arquivos inteiro.",
      },
    },
    note: "Abra {url} e clique em Varrer. Comece por {var} ou {home}; uma varredura completa de {root} leva o tempo que o disco levar.",
    terminal: "Terminal",
    commandsLabel: "Comandos de instalação",
    links: {
      zip: "Baixar .zip",
      portainer: "Stack do Portainer",
      source: "A partir do código-fonte",
      cli: "Referência da CLI",
    },
  },
  trust: {
    title: "O que ele não faz.",
    items: {
      readOnly: {
        title: "Somente leitura",
        copy: "Nada de excluir, mover ou editar. As únicas gravações vão para o próprio diretório de dados.",
      },
      telemetry: {
        title: "Sem telemetria",
        copy: "Nenhuma chamada externa em execução. Funciona com o cabo de rede desconectado.",
      },
      docker: {
        title: "Docker somente GET",
        copy: "O app conversa com um proxy de socket que só permite GET. Ele nunca recebe acesso de escrita.",
      },
      paths: {
        title: "Caminhos validados",
        copy: "Os caminhos da API são verificados contra as raízes indexadas. Qualquer tentativa de sair delas é rejeitada.",
      },
    },
    note: "Sem autenticação na v1. Vincule a localhost ou coloque atrás de TLS.",
    link: "Detalhes de segurança",
  },
  faq: {
    title: "Perguntas que operadores fazem.",
    lede: "Respostas curtas aqui. A documentação traz as longas, incluindo permissões e modos de falha.",
    more: "Solução de problemas",
    items: {
      changes: {
        q: "O mish altera algo no disco?",
        a: "Não. Ele nunca exclui, move ou edita arquivos varridos, e a v1 não expõe nenhuma operação destrutiva. Os instantâneos são gravados no próprio diretório de dados e em nenhum outro lugar.",
      },
      memory: {
        q: "Quanta memória uma varredura usa?",
        a: "O scanner grava os nós em fluxo no disco com um estado proporcional à profundidade, não ao número de arquivos. A meta de projeto é menos de 512 MB com 50 milhões de arquivos e menos de 1 GB para a stack completa. Meça a sua própria árvore antes de uma execução com 50M de arquivos.",
      },
      root: {
        q: "Preciso de root?",
        a: "Para varrer o sistema de arquivos inteiro, sim, ou CAP_DAC_READ_SEARCH. Montar um caminho mais restrito como somente leitura funciona sem acesso amplo.",
      },
      rootless: {
        q: "O que acontece com Docker rootless ou Podman?",
        a: "As visualizações do Docker indicam indisponibilidade. O scanner, o índice e todas as outras visualizações continuam funcionando. O Docker é opcional.",
      },
      auth: {
        q: "Há autenticação?",
        a: "Não na v1. Vincule a localhost ou coloque atrás de um proxy reverso com TLS. Não exponha a porta 9543 diretamente à internet.",
      },
      platforms: {
        q: "Quais plataformas são compatíveis?",
        a: "O Linux é o alvo principal e tem o caminho rápido. O scanner portátil compila no macOS e no Windows; o caminho otimizado é o do Linux.",
      },
      update: {
        q: "Como faço para atualizar?",
        a: "Execute git pull e depois docker compose up -d --build. Os instantâneos permanecem no volume mish-data.",
      },
      scripts: {
        q: "Posso consultá-lo a partir de scripts?",
        a: "Sim. Todo comando da CLI emite JSON com --json, e o daemon expõe um socket JSON-RPC versionado. A API REST o espelha para o cliente web.",
      },
    },
  },
  footer: {
    title: "Aponte para um disco.",
    srTitle: "Rodapé do site",
    tagline: "Um índice de disco rápido e headless que você percorre no navegador.",
    colophon: "Composto em Supreme e Azeret Mono. Feito com Rust, Bun, Svelte e Astro.",
    groups: {
      product: {
        title: "Produto",
        links: { why: "Por quê", views: "Visualizações", install: "Instalar" },
      },
      docs: {
        title: "Docs",
        links: {
          overview: "Visão geral",
          gettingStarted: "Primeiros passos",
          installation: "Instalação",
          webUi: "Interface web",
        },
      },
      reference: {
        title: "Referência",
        links: { cli: "CLI", api: "API", architecture: "Arquitetura", security: "Segurança" },
      },
      project: {
        title: "Projeto",
        links: {
          github: "GitHub",
          changelog: "Histórico de mudanças",
          license: "Licença",
          issues: "Issues",
        },
      },
    },
  },
  notFound: {
    title: "Página não encontrada",
    description: "Este caminho não está no índice do mish. Volte ao mapa ou abra a documentação.",
    heading: "Este caminho não está no índice.",
    lede: "A página que você pediu não está neste instantâneo. O mapa continua aqui, e a documentação tem todas as visualizações, comandos e endpoints.",
    back: "Voltar ao mapa",
    docs: "Abrir a documentação",
  },
};

export default ptBr;
