// Simplified Chinese landing strings.

export default {
  meta: {
    title: "mish — 面向 Linux 服务器的磁盘空间分析工具",
    description:
      "只需扫描一次文件系统，即可在浏览器中以交互式矩形树图浏览。只读、感知 Docker、以 JSON 为先，专为服务器打造。",
  },
  skipLink: "跳到正文",
  language: {
    label: "语言",
    menuLabel: "选择语言",
  },
  header: {
    homeLabel: "mish 首页",
    primaryNav: "主导航",
    mobileNav: "移动端导航",
    nav: {
      why: "为什么",
      how: "原理",
      views: "视图",
      docs: "文档",
    },
    getStarted: "开始使用",
    menu: "菜单",
  },
  copy: {
    button: "复制",
    copied: "已复制",
    copiedStatus: "已复制到剪贴板。",
    failed: "请手动复制",
    failedStatus: "复制失败。请选中命令后手动复制。",
  },
  hero: {
    title: "磁盘空间都去哪儿了？",
    lede: "一款只读的磁盘空间分析工具。为文件系统建一次索引，然后在浏览器里逐层浏览；面积就是分配大小，所以最大的文件夹就是最大的图块。",
    ctaDocker: "用 Docker 运行",
    ctaViews: "查看视图",
    trust: "从设计上就是只读的。{license}。",
    factsLabel: "特性",
    facts: {
      folderSizes: { label: "获取文件夹大小", note: "只读一列" },
      scanMemory: { label: "扫描内存", note: "流式写入磁盘" },
      telemetry: { label: "遥测请求", note: "默认离线" },
    },
  },
  map: {
    crumbsLabel: "快照路径",
    root: "快照",
    sampleTag: "示例快照",
    path: "路径",
    allocated: "分配大小",
    items: "项数",
    canvasLabel: "示例快照的矩形树图",
    legendLabel: "颜色图例",
    hint: "打开一个图块即可深入查看。",
    back: "返回上一级",
    caption: "一张可交互的示例快照地图。客户端遵循同样的规则：面积就是分配大小。",
    blockOpen: "{name} {size}，{items} 项。打开 {path}。",
    blockSelect: "{name} {size}，{items} 项。选择 {path}。",
    selected: "已选择 {path}，{size}。此示例中没有更深层的细分。",
    opened: "已打开 {path}。共 {count} 个条目。",
    kinds: {
      containers: "容器",
      volumes: "卷",
      images: "镜像",
      cache: "缓存",
      logs: "日志",
      system: "系统",
      home: "主目录",
      data: "数据",
      other: "其他",
    },
  },
  statement: {
    titleLine1: "面积就是字节。",
    titleLine2: "别无其他。",
    body1: "大一倍的文件夹，面积也大一倍。没有美化小文件夹的饼图，也没有把长尾藏起来的前十名列表。",
    body2:
      "这张地图就是画出来的索引。可以静静地读一个图块，也可以打开它继续往下走。数字始终与目录树在一起。",
  },
  howItWorks: {
    title: "扫描一次，从此不再等待。",
    lede: "扫描器是一条数据流，索引是一组平面文件。查询只是读取，而不是重新遍历。",
    artifactLabel: "{title}产物",
    more: "阅读架构说明",
    steps: {
      scan: {
        title: "扫描",
        copy: "扫描器按先序遍历目录树，把节点记录流式写入磁盘。内存占用取决于深度，而不是文件数量。硬链接的文件只计算一次。",
      },
      index: {
        title: "索引",
        copy: "一个快照由四个平面文件组成：清单、定长节点记录、拼接的名称，以及一列子树大小。文件夹总量只需一次读取，无需递归查询。",
      },
      explore: {
        title: "浏览",
        copy: "守护进程通过 Unix 套接字按深度限制提供图块。浏览器只收到它能绘制的矩形，绝不会是五千万行数据。每个命令和端点都使用 JSON。",
      },
    },
  },
  views: {
    title: "同一个快照，六种读法。",
    lede: "所有视图共享同一个选择。在一个视图中改变范围，其他视图随之更新。任何视图都不会重新加载目录树。",
    tabsLabel: "视图",
    sampleMeta: "示例快照，{size}",
    guide: "Web UI 指南",
    also: "客户端中还有：直方图、按扩展名、时间和所有者的细分、重复文件候选，以及快照差异。",
    itemCount: "{count} 项",
    /** Upper case. */
    barsHeading: "按分配大小前 6 名",
    /** Upper case. */
    containersHeading: "容器",
    /** Upper case. */
    sample: "示例",
    items: {
      treemap: {
        name: "矩形树图",
        blurb: "面积就是分配大小。点击图块深入查看，通过面包屑导航返回。",
      },
      sunburst: {
        name: "旭日图",
        blurb: "同一层级结构，放在径向坐标上。深度一目了然，精确大小则不然。",
      },
      icicle: {
        name: "冰柱图",
        blurb: "每个深度层级占一行，因此一条路径就是从根到文件的一条直线。",
      },
      bubble: {
        name: "气泡图",
        blurb: "用紧密排列的圆表示最大的条目，快速看出谁在主导目录树。",
      },
      bars: {
        name: "条形图",
        blurb: "前 25 个条目的排名。可在分配大小和表观大小之间切换。",
      },
      docker: {
        name: "Docker",
        blurb: "容器、镜像和卷的大小，以及来自仅限 GET 的套接字的实时 CPU 和内存数据。",
      },
    },
  },
  metrics: {
    /** Upper case. Short label before a CPU percentage. */
    cpu: "CPU {value}",
    /** Upper case. Short label before a memory size. */
    mem: "内存 {value}",
  },
  docker: {
    title: "最大的文件夹藏在容器里。",
    body1:
      "mish 从 Docker Engine API 读取容器、镜像和卷的大小，并把挂载映射到快照上。卷在矩形树图中不再是一个来历不明的数字。",
    body2:
      "套接字仅限 GET，并经过代理。应用永远不会获得 Docker 的写权限；没有套接字时，Docker 视图会显示不可用，其他一切照常工作。",
    tag: "仅限 GET",
    link: "Docker 集成",
    cardLabel: "示例容器视图",
    cardTitle: "容器",
    cardTag: "示例",
    noMounts: "无",
  },
  install: {
    title: "三条命令，然后打开地图。",
    lede: "compose 文件会构建 Rust 核心、API 和 Web 客户端，以只读方式挂载主机，并启动一个仅限 GET 的 Docker 代理。",
    requirements: {
      os: { label: "操作系统", value: "Linux。可移植扫描器也能在 macOS 和 Windows 上构建。" },
      runtime: { label: "运行时", value: "带 Compose v2 的 Docker Engine。" },
      access: { label: "权限", value: "完整扫描文件系统需要 root 或 CAP_DAC_READ_SEARCH。" },
    },
    note: "打开 {url} 并点击“扫描”。可以先从 {var} 或 {home} 开始；完整扫描 {root} 所需的时间取决于磁盘。",
    terminal: "终端",
    commandsLabel: "安装命令",
    links: {
      zip: "下载 .zip",
      portainer: "Portainer 堆栈",
      source: "从源码构建",
      cli: "CLI 参考",
    },
  },
  trust: {
    title: "它不会做的事。",
    items: {
      readOnly: {
        title: "只读",
        copy: "不删除、不移动、不编辑。唯一的写入只发生在它自己的数据目录中。",
      },
      telemetry: {
        title: "无遥测",
        copy: "运行时没有任何外部调用。拔掉网线也能正常工作。",
      },
      docker: {
        title: "仅限 GET 的 Docker",
        copy: "应用只与允许 GET 的套接字代理通信，永远不会获得写权限。",
      },
      paths: {
        title: "路径校验",
        copy: "API 路径会与已索引的根路径进行比对，越界访问一律拒绝。",
      },
    },
    note: "v1 没有身份验证。请绑定到 localhost，或放在 TLS 之后。",
    link: "安全详情",
  },
  faq: {
    title: "运维人员常问的问题。",
    lede: "这里是简短回答。详细回答见文档，包括权限和故障情形。",
    more: "故障排查",
    items: {
      changes: {
        q: "mish 会修改磁盘上的任何内容吗？",
        a: "不会。它从不删除、移动或编辑被扫描的文件，v1 也没有提供任何破坏性操作。快照只写入它自己的数据目录。",
      },
      memory: {
        q: "一次扫描要用多少内存？",
        a: "扫描器把节点流式写入磁盘，所需状态与深度成正比，而不是与文件数成正比。设计预算是 5000 万个文件时低于 512 MB，整个技术栈低于 1 GB。在扫描 5000 万文件之前，请先测量你自己的目录树。",
      },
      root: {
        q: "需要 root 吗？",
        a: "完整扫描文件系统需要 root 或 CAP_DAC_READ_SEARCH。以只读方式挂载一个更小的路径则无需广泛的访问权限。",
      },
      rootless: {
        q: "使用 rootless Docker 或 Podman 会怎样？",
        a: "Docker 视图会显示不可用。扫描器、索引和其他所有视图照常工作。Docker 是可选的。",
      },
      auth: {
        q: "有身份验证吗？",
        a: "v1 没有。请把它绑定到 localhost，或放在带 TLS 的反向代理之后。不要把 9543 端口直接暴露到互联网。",
      },
      platforms: {
        q: "支持哪些平台？",
        a: "Linux 是主要目标平台，拥有快速路径。可移植扫描器也能在 macOS 和 Windows 上构建；但经过调优的是 Linux 路径。",
      },
      update: {
        q: "如何更新？",
        a: "先运行 git pull，再运行 docker compose up -d --build。快照保存在 mish-data 卷中。",
      },
      scripts: {
        q: "可以在脚本中查询吗？",
        a: "可以。每个 CLI 命令加上 --json 都会输出 JSON，守护进程还提供带版本号的 JSON-RPC 套接字。REST API 为 Web 客户端提供相同的能力。",
      },
    },
  },
  footer: {
    title: "把它指向一块磁盘。",
    srTitle: "网站页脚",
    tagline: "一个快速、无界面的磁盘索引，可以在浏览器中逐层浏览。",
    colophon: "字体为 Supreme 和 Azeret Mono。使用 Rust、Bun、Svelte 和 Astro 构建。",
    groups: {
      product: {
        title: "产品",
        links: { why: "为什么", views: "视图", install: "安装" },
      },
      docs: {
        title: "文档",
        links: {
          overview: "概述",
          gettingStarted: "快速入门",
          installation: "安装",
          webUi: "Web UI",
        },
      },
      reference: {
        title: "参考",
        links: { cli: "CLI", api: "API", architecture: "架构", security: "安全" },
      },
      project: {
        title: "项目",
        links: { github: "GitHub", changelog: "更新日志", license: "许可证", issues: "问题反馈" },
      },
    },
  },
  notFound: {
    title: "页面未找到",
    description: "此路径不在 mish 索引中。返回地图或打开文档。",
    heading: "此路径不在索引中。",
    lede: "你要找的页面不在这个快照里。地图还在，文档中有每个视图、命令和端点的说明。",
    back: "返回地图",
    docs: "打开文档",
  },
} as const;
