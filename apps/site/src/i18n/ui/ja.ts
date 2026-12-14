// Japanese landing strings.

export default {
  meta: {
    title: "mish — Linux サーバー向けディスク容量アナライザー",
    description:
      "ファイルシステムを一度スキャンすれば、あとはブラウザーのインタラクティブなツリーマップで探索できます。読み取り専用、Docker 対応、JSON ファースト。サーバーのために作られています。",
  },
  skipLink: "コンテンツへスキップ",
  language: {
    label: "言語",
    menuLabel: "言語を選択",
  },
  header: {
    homeLabel: "mish、ホーム",
    primaryNav: "メイン",
    mobileNav: "モバイル",
    nav: {
      why: "特長",
      how: "仕組み",
      views: "ビュー",
      docs: "ドキュメント",
    },
    getStarted: "はじめる",
    menu: "メニュー",
  },
  copy: {
    button: "コピー",
    copied: "コピー済み",
    copiedStatus: "クリップボードにコピーしました。",
    failed: "選択してコピー",
    failedStatus: "コピーできませんでした。コマンドを選択して手動でコピーしてください。",
  },
  hero: {
    title: "ディスク容量はどこへ消えた？",
    lede: "読み取り専用のディスク容量アナライザーです。ファイルシステムを一度インデックス化すれば、あとはブラウザーでたどるだけ。面積は割り当てバイト数なので、いちばん大きなフォルダーがいちばん大きなブロックになります。",
    ctaDocker: "Docker で実行",
    ctaViews: "ビューを見る",
    trust: "設計から読み取り専用。{license}。",
    factsLabel: "特性",
    facts: {
      folderSizes: { label: "フォルダーサイズ", note: "1列の読み取りで取得" },
      scanMemory: { label: "スキャン時のメモリ", note: "ディスクへストリーム" },
      telemetry: { label: "テレメトリ通信", note: "標準でオフライン" },
    },
  },
  map: {
    crumbsLabel: "スナップショットのパス",
    root: "スナップショット",
    sampleTag: "サンプルスナップショット",
    path: "パス",
    allocated: "割り当てサイズ",
    items: "項目数",
    canvasLabel: "サンプルスナップショットのツリーマップ",
    legendLabel: "色の凡例",
    hint: "ブロックを開いてドリルダウンします。",
    back: "1つ上の階層へ",
    caption:
      "サンプルスナップショットの実際に動くマップです。クライアントも同じルールを使います。面積は割り当てバイト数です。",
    blockOpen: "{name} {size}、{items}項目。{path} を開く。",
    blockSelect: "{name} {size}、{items}項目。{path} を選択。",
    selected: "{path} を選択しました（{size}）。このサンプルにはこれ以上の内訳はありません。",
    opened: "{path} を開きました。{count}件のエントリ。",
    kinds: {
      containers: "コンテナー",
      volumes: "ボリューム",
      images: "イメージ",
      cache: "キャッシュ",
      logs: "ログ",
      system: "システム",
      home: "ホーム",
      data: "データ",
      other: "その他",
    },
  },
  statement: {
    titleLine1: "面積はバイト数。",
    titleLine2: "それ以外は何もない。",
    body1:
      "2倍の大きさのフォルダーには2倍の面積。小さなフォルダーを大きく見せる円グラフも、ロングテールを隠すトップ10リストもありません。",
    body2:
      "マップはインデックスをそのまま描いたものです。ブロックを眺めて読むことも、開いてさらにたどることもできます。数値がツリーから離れることはありません。",
  },
  howItWorks: {
    title: "スキャンは一度だけ。もう待たない。",
    lede: "スキャナーはストリームです。インデックスはフラットファイルの集まりです。クエリはクロールではなく読み取りです。",
    artifactLabel: "{title} の成果物",
    more: "アーキテクチャを読む",
    steps: {
      scan: {
        title: "スキャン",
        copy: "スキャナーは前順でツリーをたどり、ノードレコードをディスクへストリームします。メモリはファイル数ではなく深さに比例します。ハードリンクされたファイルは1回だけ数えます。",
      },
      index: {
        title: "インデックス",
        copy: "スナップショットは4つのフラットファイルです。マニフェスト、固定長のノードレコード、連結された名前、サブツリーサイズの列。フォルダーの合計は再帰クエリではなく、1回の読み取りで得られます。",
      },
      explore: {
        title: "探索",
        copy: "デーモンは深さを制限したタイルを Unix ソケット経由で返します。ブラウザーが受け取るのは描画できる矩形だけで、5,000万行を受け取ることはありません。すべてのコマンドとエンドポイントは JSON です。",
      },
    },
  },
  views: {
    title: "同じスナップショットを6通りに読む。",
    lede: "すべてのビューは同じ選択に連動しています。どれかでスコープを変えれば、ほかのビューも追従します。ツリーを再読み込みするビューはありません。",
    tabsLabel: "ビュー",
    sampleMeta: "サンプルスナップショット、{size}",
    guide: "Web UI ガイド",
    also: "クライアントにはほかにも、ヒストグラム、拡張子・経過期間・所有者別の内訳、重複候補、スナップショットの差分があります。",
    itemCount: "{count}項目",
    /** Upper case. */
    barsHeading: "割り当てサイズ上位6件",
    /** Upper case. */
    containersHeading: "コンテナー",
    /** Upper case. */
    sample: "サンプル",
    items: {
      treemap: {
        name: "ツリーマップ",
        blurb:
          "面積は割り当てバイト数。ブロックをクリックしてドリルダウンし、パンくずリストで戻ります。",
      },
      sunburst: {
        name: "サンバースト",
        blurb:
          "同じ階層を放射状に表示します。深さはひと目でわかりますが、正確なサイズは読み取りにくくなります。",
      },
      icicle: {
        name: "アイシクル",
        blurb: "深さごとに1行。パスがルートからファイルまで一直線に読めます。",
      },
      bubble: {
        name: "バブル",
        blurb: "大きなエントリを円で詰め込んで表示。ツリーで何が支配的かをすばやく把握できます。",
      },
      bars: {
        name: "棒グラフ",
        blurb:
          "上位25件のエントリをランキング表示。割り当てサイズと見かけのサイズを切り替えられます。",
      },
      docker: {
        name: "Docker",
        blurb:
          "コンテナー、イメージ、ボリュームのサイズに加え、GET 専用ソケットから取得するライブの CPU とメモリ。",
      },
    },
  },
  metrics: {
    /** Upper case. Short label before a CPU percentage. */
    cpu: "CPU {value}",
    /** Upper case. Short label before a memory size. */
    mem: "メモリ {value}",
  },
  docker: {
    title: "いちばん大きなフォルダーはコンテナーの中にある。",
    body1:
      "mish は Docker Engine API からコンテナー、イメージ、ボリュームのサイズを読み取り、マウントをスナップショットに対応付けます。ツリーマップのボリュームが正体不明の数字ではなくなります。",
    body2:
      "ソケットはプロキシ経由の GET 専用です。アプリが Docker への書き込み権限を得ることはなく、ソケットがなければ Docker ビューは利用不可と表示されます。それ以外はすべてそのまま動きます。",
    tag: "GET 専用",
    link: "Docker 連携",
    cardLabel: "コンテナービューのサンプル",
    cardTitle: "コンテナー",
    cardTag: "サンプル",
    noMounts: "なし",
  },
  install: {
    title: "コマンドは3つ。あとはマップを開くだけ。",
    lede: "compose ファイルが Rust コア、API、Web クライアントをビルドし、ホストを読み取り専用でマウントして、GET 専用の Docker プロキシを起動します。",
    requirements: {
      os: {
        label: "OS",
        value: "Linux。ポータブルスキャナーは macOS と Windows でもビルドできます。",
      },
      runtime: { label: "ランタイム", value: "Docker Engine と Compose v2。" },
      access: {
        label: "アクセス",
        value: "ファイルシステム全体をスキャンするには root または CAP_DAC_READ_SEARCH。",
      },
    },
    note: "{url} を開いて「スキャン」を押します。まずは {var} か {home} から。{root} 全体のスキャンにはディスクに見合った時間がかかります。",
    terminal: "ターミナル",
    commandsLabel: "インストールコマンド",
    links: {
      zip: ".zip をダウンロード",
      portainer: "Portainer スタック",
      source: "ソースから",
      cli: "CLI リファレンス",
    },
  },
  trust: {
    title: "mish がしないこと。",
    items: {
      readOnly: {
        title: "読み取り専用",
        copy: "削除、移動、編集はしません。書き込むのは自身のデータフォルダーだけです。",
      },
      telemetry: {
        title: "テレメトリなし",
        copy: "実行時に外部への通信はありません。ネットワークを抜いても動きます。",
      },
      docker: {
        title: "GET 専用の Docker",
        copy: "アプリは GET だけを許可するソケットプロキシと通信します。書き込み権限を得ることはありません。",
      },
      paths: {
        title: "検証済みのパス",
        copy: "API のパスはインデックス化されたルートと照合されます。その外へのトラバーサルは拒否されます。",
      },
    },
    note: "v1 には認証がありません。localhost にバインドするか、TLS の背後に置いてください。",
    link: "セキュリティの詳細",
  },
  faq: {
    title: "運用者からよくある質問。",
    lede: "ここでは短く答えます。権限や障害時の挙動を含む詳しい説明はドキュメントにあります。",
    more: "トラブルシューティング",
    items: {
      changes: {
        q: "mish はディスク上の何かを変更しますか？",
        a: "いいえ。スキャンしたファイルを削除、移動、編集することはなく、v1 には破壊的な操作はありません。スナップショットは自身のデータフォルダーにだけ書き込まれます。",
      },
      memory: {
        q: "スキャンにはどれくらいのメモリを使いますか？",
        a: "スキャナーは、ファイル数ではなく深さに比例する状態でノードをディスクへストリームします。設計上の目標は、5,000万ファイルで 512 MB 未満、スタック全体で 1 GB 未満です。5,000万ファイル規模で実行する前に、ご自身のツリーで計測してください。",
      },
      root: {
        q: "root は必要ですか？",
        a: "ファイルシステム全体をスキャンするなら、root か CAP_DAC_READ_SEARCH が必要です。より狭いパスを読み取り専用でマウントすれば、広いアクセス権なしで動きます。",
      },
      rootless: {
        q: "rootless の Docker や Podman ではどうなりますか？",
        a: "Docker ビューは利用不可と表示されます。スキャナー、インデックス、その他のビューはすべてそのまま動きます。Docker は必須ではありません。",
      },
      auth: {
        q: "認証はありますか？",
        a: "v1 にはありません。localhost にバインドするか、TLS 付きのリバースプロキシの背後に置いてください。ポート 9543 をインターネットに直接公開しないでください。",
      },
      platforms: {
        q: "どのプラットフォームに対応していますか？",
        a: "主な対象は Linux で、高速なコードパスがあります。ポータブルスキャナーは macOS と Windows でもビルドできますが、チューニングされているのは Linux のパスです。",
      },
      update: {
        q: "アップデートはどうすればいいですか？",
        a: "git pull を実行してから docker compose up -d --build を実行します。スナップショットは mish-data ボリュームに残ります。",
      },
      scripts: {
        q: "スクリプトからクエリできますか？",
        a: "はい。すべての CLI コマンドは --json で JSON を出力し、デーモンはバージョン管理された JSON-RPC ソケットを公開しています。REST API は Web クライアント向けにそれを反映したものです。",
      },
    },
  },
  footer: {
    title: "ディスクに向けてみよう。",
    srTitle: "サイトフッター",
    tagline: "ブラウザーでたどれる、高速なヘッドレスのディスクインデックス。",
    colophon: "書体は Supreme と Azeret Mono。Rust、Bun、Svelte、Astro で構築しています。",
    groups: {
      product: {
        title: "製品",
        links: { why: "特長", views: "ビュー", install: "インストール" },
      },
      docs: {
        title: "ドキュメント",
        links: {
          overview: "概要",
          gettingStarted: "はじめに",
          installation: "インストール",
          webUi: "Web UI",
        },
      },
      reference: {
        title: "リファレンス",
        links: { cli: "CLI", api: "API", architecture: "アーキテクチャ", security: "セキュリティ" },
      },
      project: {
        title: "プロジェクト",
        links: {
          github: "GitHub",
          changelog: "変更履歴",
          license: "ライセンス",
          issues: "Issues",
        },
      },
    },
  },
  notFound: {
    title: "ページが見つかりません",
    description:
      "このパスは mish のインデックスにありません。マップに戻るか、ドキュメントを開いてください。",
    heading: "このパスはインデックスにありません。",
    lede: "お探しのページはこのスナップショットにありません。マップはここにあり、ドキュメントにはすべてのビュー、コマンド、エンドポイントが載っています。",
    back: "マップに戻る",
    docs: "ドキュメントを開く",
  },
} as const;
