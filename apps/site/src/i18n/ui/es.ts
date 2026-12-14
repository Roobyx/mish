// Spanish (neutral) landing strings.
import type { Translation } from "../types.js";
import type en from "./en.js";

const es: Translation<typeof en> = {
  meta: {
    title: "mish — analizador de espacio en disco para servidores Linux",
    description:
      "Escanee un sistema de archivos una vez y explórelo como un mapa de árbol interactivo en el navegador. Solo lectura, compatible con Docker, JSON primero y pensado para servidores.",
  },
  skipLink: "Ir al contenido",
  language: {
    label: "Idioma",
    menuLabel: "Elegir un idioma",
  },
  header: {
    homeLabel: "mish, inicio",
    primaryNav: "Principal",
    mobileNav: "Móvil",
    nav: {
      why: "Por qué",
      how: "Cómo",
      views: "Vistas",
      docs: "Documentación",
    },
    getStarted: "Comenzar",
    menu: "Menú",
  },
  copy: {
    button: "Copiar",
    copied: "Copiado",
    copiedStatus: "Copiado al portapapeles.",
    failed: "Seleccionar y copiar",
    failedStatus: "No se pudo copiar. Seleccione el comando y cópielo manualmente.",
  },
  hero: {
    title: "¿Adónde se fue el espacio en disco?",
    lede: "Un analizador de espacio en disco de solo lectura. Indexe un sistema de archivos una vez y recórralo en el navegador; el área son los bytes asignados, así que la carpeta más grande es el bloque más grande.",
    ctaDocker: "Ejecutar con Docker",
    ctaViews: "Ver las vistas",
    trust: "Solo lectura por diseño. {license}.",
    factsLabel: "Propiedades",
    facts: {
      folderSizes: { label: "tamaños de carpeta", note: "una lectura de columna" },
      scanMemory: { label: "memoria del escaneo", note: "se transmite al disco" },
      telemetry: { label: "llamadas de telemetría", note: "sin conexión de forma predeterminada" },
    },
  },
  map: {
    crumbsLabel: "Ruta de la instantánea",
    root: "instantánea",
    sampleTag: "Instantánea de ejemplo",
    path: "Ruta",
    allocated: "Asignado",
    items: "Elementos",
    canvasLabel: "Mapa de árbol de la instantánea de ejemplo",
    legendLabel: "Leyenda de colores",
    hint: "Abra un bloque para profundizar.",
    back: "Subir un nivel",
    caption:
      "Un mapa funcional de una instantánea de ejemplo. El cliente usa la misma regla: el área son los bytes asignados.",
    blockOpen: "{name} {size}, {items} elementos. Abrir {path}.",
    blockSelect: "{name} {size}, {items} elementos. Seleccionar {path}.",
    selected: "Seleccionado {path}, {size}. Este ejemplo no tiene un desglose más profundo.",
    opened: "Abierto {path}. {count} entradas.",
    kinds: {
      containers: "Contenedores",
      volumes: "Volúmenes",
      images: "Imágenes",
      cache: "Caché",
      logs: "Registros",
      system: "Sistema",
      home: "Inicio",
      data: "Datos",
      other: "Otros",
    },
  },
  statement: {
    titleLine1: "El área son bytes.",
    titleLine2: "Nada más.",
    body1:
      "Una carpeta del doble de tamaño ocupa el doble de área. Sin gráficos circulares que favorecen a las carpetas pequeñas, sin listas de los diez primeros que ocultan la cola larga.",
    body2:
      "El mapa es el índice, dibujado. Lea un bloque de un vistazo o ábralo y siga recorriendo. Los números nunca salen del árbol.",
  },
  howItWorks: {
    title: "Escanee una vez. Deje de esperar.",
    lede: "El escáner es un flujo. El índice es un conjunto de archivos planos. Las consultas son lecturas, no recorridos.",
    artifactLabel: "Artefacto: {title}",
    more: "Leer la arquitectura",
    steps: {
      scan: {
        title: "Escanear",
        copy: "El escáner recorre el árbol en preorden y transmite los registros de nodos al disco. La memoria depende de la profundidad, no de la cantidad de archivos. Los archivos con enlaces físicos se cuentan una sola vez.",
      },
      index: {
        title: "Indexar",
        copy: "Una instantánea son cuatro archivos planos: un manifiesto, registros de nodos de tamaño fijo, nombres concatenados y una columna de tamaños de subárbol. El total de una carpeta es una sola lectura, no una consulta recursiva.",
      },
      explore: {
        title: "Explorar",
        copy: "El daemon sirve mosaicos de profundidad limitada a través de un socket Unix. El navegador recibe los rectángulos que puede dibujar, nunca cincuenta millones de filas. Cada comando y cada endpoint habla JSON.",
      },
    },
  },
  views: {
    title: "La misma instantánea, leída de seis formas.",
    lede: "Todas las vistas comparten la misma selección. Cambie el ámbito en una y las demás la siguen. Ninguna vista vuelve a cargar el árbol.",
    tabsLabel: "Vistas",
    sampleMeta: "Instantánea de ejemplo, {size}",
    guide: "Guía de la interfaz web",
    also: "También en el cliente: histograma, desgloses por extensión, antigüedad y propietario, posibles duplicados y diferencias entre instantáneas.",
    itemCount: "{count} elementos",
    /** Upper case. */
    barsHeading: "TOP 6 POR ASIGNADO",
    /** Upper case. */
    containersHeading: "CONTENEDORES",
    /** Upper case. */
    sample: "EJEMPLO",
    items: {
      treemap: {
        name: "Mapa de árbol",
        blurb:
          "El área son los bytes asignados. Haga clic en un bloque para profundizar; la ruta de navegación lo lleva de vuelta.",
      },
      sunburst: {
        name: "Proyección solar",
        blurb:
          "La misma jerarquía en un eje radial. La profundidad se lee de un vistazo; los tamaños exactos, no.",
      },
      icicle: {
        name: "Carámbano",
        blurb:
          "Una fila por nivel de profundidad, así una ruta se lee como una línea recta de la raíz al archivo.",
      },
      bubble: {
        name: "Burbujas",
        blurb:
          "Círculos agrupados para las entradas más grandes. Una lectura rápida de lo que domina el árbol.",
      },
      bars: {
        name: "Barras",
        blurb: "Las 25 entradas principales, ordenadas. Alterne entre tamaño asignado y aparente.",
      },
      docker: {
        name: "Docker",
        blurb:
          "Tamaños de contenedores, imágenes y volúmenes, con CPU y memoria en vivo desde un socket de solo GET.",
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
    title: "Las carpetas más grandes están dentro de los contenedores.",
    body1:
      "mish lee los tamaños de contenedores, imágenes y volúmenes desde la API de Docker Engine y ubica los montajes en la instantánea. Un volumen deja de ser un número misterioso en el mapa de árbol.",
    body2:
      "El socket es de solo GET, a través de un proxy. La aplicación nunca obtiene acceso de escritura a Docker, y las vistas de Docker indican que no están disponibles cuando no hay socket. Todo lo demás sigue funcionando.",
    tag: "Solo GET",
    link: "Integración con Docker",
    cardLabel: "Vista de contenedores de ejemplo",
    cardTitle: "Contenedores",
    cardTag: "Ejemplo",
    noMounts: "ninguno",
  },
  install: {
    title: "Tres comandos. Después, abra el mapa.",
    lede: "El archivo compose compila el núcleo en Rust, la API y el cliente web, monta el host en solo lectura e inicia un proxy de Docker de solo GET.",
    requirements: {
      os: {
        label: "SO",
        value: "Linux. El escáner portable también compila en macOS y Windows.",
      },
      runtime: { label: "Entorno", value: "Docker Engine con Compose v2." },
      access: {
        label: "Acceso",
        value: "Root o CAP_DAC_READ_SEARCH para escanear el sistema de archivos completo.",
      },
    },
    note: "Abra {url} y pulse Escanear. Comience con {var} o {home}; un escaneo completo de {root} tarda lo que tarde el disco.",
    terminal: "Terminal",
    commandsLabel: "Comandos de instalación",
    links: {
      zip: "Descargar .zip",
      portainer: "Stack de Portainer",
      source: "Desde el código fuente",
      cli: "Referencia de la CLI",
    },
  },
  trust: {
    title: "Lo que no hará.",
    items: {
      readOnly: {
        title: "Solo lectura",
        copy: "No elimina, no mueve ni edita. Solo escribe en su propio directorio de datos.",
      },
      telemetry: {
        title: "Sin telemetría",
        copy: "Ninguna llamada externa en tiempo de ejecución. Funciona con la red desconectada.",
      },
      docker: {
        title: "Docker de solo GET",
        copy: "La aplicación se comunica con un proxy de socket que solo permite GET. Nunca obtiene acceso de escritura.",
      },
      paths: {
        title: "Rutas validadas",
        copy: "Las rutas de la API se comprueban contra las raíces indexadas. Se rechaza cualquier intento de salir de ellas.",
      },
    },
    note: "Sin autenticación en v1. Escuche solo en localhost o colóquelo detrás de TLS.",
    link: "Detalles de seguridad",
  },
  faq: {
    title: "Preguntas de los administradores.",
    lede: "Aquí, respuestas breves. La documentación tiene las largas, incluidos permisos y modos de falla.",
    more: "Solución de problemas",
    items: {
      changes: {
        q: "¿mish modifica algo en el disco?",
        a: "No. Nunca elimina, mueve ni edita los archivos escaneados, y v1 no expone ninguna operación destructiva. Las instantáneas se escriben en su propio directorio de datos y en ningún otro lugar.",
      },
      memory: {
        q: "¿Cuánta memoria usa un escaneo?",
        a: "El escáner transmite los nodos al disco con un estado proporcional a la profundidad, no a la cantidad de archivos. El objetivo de diseño es menos de 512 MB con 50 millones de archivos y menos de 1 GB para todo el stack. Mida su propio árbol antes de una ejecución de 50M de archivos.",
      },
      root: {
        q: "¿Necesito root?",
        a: "Para escanear el sistema de archivos completo, sí, o CAP_DAC_READ_SEARCH. Montar una ruta más acotada en solo lectura funciona sin acceso amplio.",
      },
      rootless: {
        q: "¿Qué pasa con Docker sin root o con Podman?",
        a: "Las vistas de Docker indican que no están disponibles. El escáner, el índice y todas las demás vistas siguen funcionando. Docker es opcional.",
      },
      auth: {
        q: "¿Hay autenticación?",
        a: "No en v1. Vincúlelo a localhost o colóquelo detrás de un proxy inverso con TLS. No exponga el puerto 9543 directamente a internet.",
      },
      platforms: {
        q: "¿Qué plataformas son compatibles?",
        a: "Linux es la plataforma principal y tiene la ruta rápida. El escáner portable compila en macOS y Windows; la ruta de Linux es la optimizada.",
      },
      update: {
        q: "¿Cómo actualizo?",
        a: "Ejecute git pull y luego docker compose up -d --build. Las instantáneas permanecen en el volumen mish-data.",
      },
      scripts: {
        q: "¿Puedo consultarlo desde scripts?",
        a: "Sí. Cada comando de la CLI emite JSON con --json, y el daemon expone un socket JSON-RPC versionado. La API REST lo replica para el cliente web.",
      },
    },
  },
  footer: {
    title: "Apúntelo a un disco.",
    srTitle: "Pie de página del sitio",
    tagline: "Un índice de disco rápido y sin interfaz que puede recorrer en el navegador.",
    colophon: "Compuesto en Supreme y Azeret Mono. Hecho con Rust, Bun, Svelte y Astro.",
    groups: {
      product: {
        title: "Producto",
        links: { why: "Por qué", views: "Vistas", install: "Instalar" },
      },
      docs: {
        title: "Documentación",
        links: {
          overview: "Descripción general",
          gettingStarted: "Primeros pasos",
          installation: "Instalación",
          webUi: "Interfaz web",
        },
      },
      reference: {
        title: "Referencia",
        links: { cli: "CLI", api: "API", architecture: "Arquitectura", security: "Seguridad" },
      },
      project: {
        title: "Proyecto",
        links: {
          github: "GitHub",
          changelog: "Registro de cambios",
          license: "Licencia",
          issues: "Incidencias",
        },
      },
    },
  },
  notFound: {
    title: "Página no encontrada",
    description: "Esta ruta no está en el índice de mish. Vuelva al mapa o abra la documentación.",
    heading: "Esta ruta no está en el índice.",
    lede: "La página que buscó no está en esta instantánea. El mapa sigue aquí, y la documentación tiene cada vista, comando y endpoint.",
    back: "Volver al mapa",
    docs: "Abrir la documentación",
  },
};

export default es;
