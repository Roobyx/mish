// Indonesian landing strings.
import type { Translation } from "../types.js";
import type en from "./en.js";

const id: Translation<typeof en> = {
  meta: {
    title: "mish — penganalisis ruang disk untuk server Linux",
    description:
      "Pindai sistem file sekali, lalu jelajahi sebagai treemap interaktif di browser Anda. Hanya-baca, memahami Docker, mengutamakan JSON, dan dibuat untuk server.",
  },
  skipLink: "Langsung ke konten",
  language: {
    label: "Bahasa",
    menuLabel: "Pilih bahasa",
  },
  header: {
    homeLabel: "mish, beranda",
    primaryNav: "Utama",
    mobileNav: "Seluler",
    nav: {
      why: "Mengapa",
      how: "Cara kerja",
      views: "Tampilan",
      docs: "Dokumentasi",
    },
    getStarted: "Mulai",
    menu: "Menu",
  },
  copy: {
    button: "Salin",
    copied: "Tersalin",
    copiedStatus: "Disalin ke papan klip.",
    failed: "Pilih lalu salin",
    failedStatus: "Gagal menyalin. Pilih perintahnya dan salin secara manual.",
  },
  hero: {
    title: "Ke mana perginya ruang disk?",
    lede: "Penganalisis ruang disk yang hanya-baca. Indeks sistem file sekali, lalu telusuri di browser; luas area adalah byte yang dialokasikan, jadi folder terbesar adalah blok terbesar.",
    ctaDocker: "Jalankan dengan Docker",
    ctaViews: "Lihat tampilannya",
    trust: "Hanya-baca sejak dirancang. {license}.",
    factsLabel: "Karakteristik",
    facts: {
      folderSizes: { label: "ukuran folder", note: "satu kali baca kolom" },
      scanMemory: { label: "memori pemindaian", note: "dialirkan ke disk" },
      telemetry: { label: "panggilan telemetri", note: "offline secara bawaan" },
    },
  },
  map: {
    crumbsLabel: "Jalur snapshot",
    root: "snapshot",
    sampleTag: "Contoh snapshot",
    path: "Jalur",
    allocated: "Dialokasikan",
    items: "Item",
    canvasLabel: "Treemap dari contoh snapshot",
    legendLabel: "Keterangan warna",
    hint: "Buka sebuah blok untuk masuk lebih dalam.",
    back: "Naik satu tingkat",
    caption:
      "Peta yang berfungsi dari sebuah contoh snapshot. Klien memakai aturan yang sama: luas area adalah byte yang dialokasikan.",
    blockOpen: "{name} {size}, {items} item. Buka {path}.",
    blockSelect: "{name} {size}, {items} item. Pilih {path}.",
    selected: "{path} dipilih, {size}. Tidak ada rincian lebih dalam di contoh ini.",
    opened: "{path} dibuka. {count} entri.",
    kinds: {
      containers: "Kontainer",
      volumes: "Volume",
      images: "Image",
      cache: "Cache",
      logs: "Log",
      system: "Sistem",
      home: "Home",
      data: "Data",
      other: "Lainnya",
    },
  },
  statement: {
    titleLine1: "Luas adalah byte.",
    titleLine2: "Tidak lebih.",
    body1:
      "Folder yang dua kali lebih besar mendapat luas dua kali lipat. Tidak ada diagram lingkaran yang membesar-besarkan folder kecil, tidak ada daftar sepuluh teratas yang menyembunyikan ekor panjang.",
    body2:
      "Peta adalah indeks yang digambar. Baca sebuah blok sekilas, atau buka dan terus telusuri. Angka-angkanya tidak pernah lepas dari pohon.",
  },
  howItWorks: {
    title: "Pindai sekali. Lalu berhenti menunggu.",
    lede: "Pemindai bekerja sebagai aliran. Indeks adalah sekumpulan file datar. Kueri hanya membaca, bukan menjelajah ulang.",
    artifactLabel: "Artefak {title}",
    more: "Baca arsitekturnya",
    steps: {
      scan: {
        title: "Pindai",
        copy: "Pemindai menelusuri pohon secara pre-order dan mengalirkan rekaman node ke disk. Memori mengikuti kedalaman, bukan jumlah file. File hardlink dihitung sekali.",
      },
      index: {
        title: "Indeks",
        copy: "Snapshot terdiri dari empat file datar: manifest, rekaman node berukuran tetap, nama yang digabungkan, dan kolom ukuran subtree. Total folder cukup satu kali baca, bukan kueri rekursif.",
      },
      explore: {
        title: "Jelajahi",
        copy: "Daemon menyajikan tile dengan batas kedalaman melalui soket Unix. Browser hanya menerima persegi panjang yang dapat digambarnya, tidak pernah lima puluh juta baris. Setiap perintah dan endpoint berbasis JSON.",
      },
    },
  },
  views: {
    title: "Snapshot yang sama, dibaca dengan enam cara.",
    lede: "Setiap tampilan terhubung ke pilihan yang sama. Ubah cakupan di satu tampilan dan yang lain mengikuti. Tidak ada tampilan yang memuat ulang pohon.",
    tabsLabel: "Tampilan",
    sampleMeta: "Contoh snapshot, {size}",
    guide: "Panduan UI web",
    also: "Juga ada di klien: histogram, rincian per ekstensi, usia, dan pemilik, kandidat duplikat, serta perbedaan antar-snapshot.",
    itemCount: "{count} item",
    /** Upper case. */
    barsHeading: "6 TERATAS MENURUT ALOKASI",
    /** Upper case. */
    containersHeading: "KONTAINER",
    /** Upper case. */
    sample: "CONTOH",
    items: {
      treemap: {
        name: "Treemap",
        blurb:
          "Luas area adalah byte yang dialokasikan. Klik sebuah blok untuk masuk lebih dalam; breadcrumb membawa Anda kembali keluar.",
      },
      sunburst: {
        name: "Sunburst",
        blurb:
          "Hierarki yang sama pada sumbu radial. Kedalaman terbaca sekilas; ukuran persisnya tidak.",
      },
      icicle: {
        name: "Icicle",
        blurb:
          "Satu baris per tingkat kedalaman, sehingga sebuah jalur terbaca sebagai garis lurus dari root ke file.",
      },
      bubble: {
        name: "Gelembung",
        blurb:
          "Lingkaran yang dipadatkan untuk entri terbesar. Cara cepat melihat apa yang mendominasi pohon.",
      },
      bars: {
        name: "Batang",
        blurb: "25 entri teratas, diurutkan. Beralih antara ukuran dialokasikan dan ukuran tampak.",
      },
      docker: {
        name: "Docker",
        blurb:
          "Ukuran kontainer, image, dan volume, dengan CPU dan memori langsung dari soket yang hanya mengizinkan GET.",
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
    title: "Folder terbesar ada di dalam kontainer.",
    body1:
      "mish membaca ukuran kontainer, image, dan volume dari Docker Engine API lalu memetakan mount ke snapshot. Volume tidak lagi menjadi angka misterius di treemap.",
    body2:
      "Soketnya hanya mengizinkan GET, melalui proxy. Aplikasi tidak pernah mendapat akses tulis ke Docker, dan tampilan Docker melaporkan tidak tersedia jika tidak ada soket. Semua fitur lain tetap berjalan.",
    tag: "Hanya GET",
    link: "Integrasi Docker",
    cardLabel: "Contoh tampilan kontainer",
    cardTitle: "Kontainer",
    cardTag: "Contoh",
    noMounts: "tidak ada",
  },
  install: {
    title: "Tiga perintah. Lalu buka petanya.",
    lede: "File compose membangun core Rust, API, dan klien web, memasang host sebagai hanya-baca, lalu menjalankan proxy Docker yang hanya mengizinkan GET.",
    requirements: {
      os: {
        label: "OS",
        value: "Linux. Pemindai portabel juga dapat dibangun di macOS dan Windows.",
      },
      runtime: { label: "Runtime", value: "Docker Engine dengan Compose v2." },
      access: {
        label: "Akses",
        value: "Root atau CAP_DAC_READ_SEARCH untuk pemindaian seluruh sistem file.",
      },
    },
    note: "Buka {url} lalu tekan Pindai. Mulailah dengan {var} atau {home}; pemindaian {root} secara penuh memakan waktu selama kecepatan disk Anda.",
    terminal: "Terminal",
    commandsLabel: "Perintah instalasi",
    links: {
      zip: "Unduh .zip",
      portainer: "Stack Portainer",
      source: "Dari kode sumber",
      cli: "Referensi CLI",
    },
  },
  trust: {
    title: "Yang tidak akan dilakukannya.",
    items: {
      readOnly: {
        title: "Hanya-baca",
        copy: "Tidak menghapus, memindahkan, atau mengedit. Penulisan hanya terjadi di direktori datanya sendiri.",
      },
      telemetry: {
        title: "Tanpa telemetri",
        copy: "Tidak ada panggilan eksternal saat berjalan. Tetap berfungsi tanpa jaringan.",
      },
      docker: {
        title: "Docker hanya GET",
        copy: "Aplikasi berbicara dengan proxy soket yang hanya mengizinkan GET. Tidak pernah mendapat akses tulis.",
      },
      paths: {
        title: "Jalur tervalidasi",
        copy: "Jalur API diperiksa terhadap root yang diindeks. Penelusuran keluar dari root tersebut ditolak.",
      },
    },
    note: "Tidak ada autentikasi di v1. Ikat ke localhost atau tempatkan di balik TLS.",
    link: "Detail keamanan",
  },
  faq: {
    title: "Pertanyaan dari para operator.",
    lede: "Jawaban singkat ada di sini. Dokumentasi memuat jawaban lengkapnya, termasuk izin dan mode kegagalan.",
    more: "Pemecahan masalah",
    items: {
      changes: {
        q: "Apakah mish mengubah sesuatu di disk?",
        a: "Tidak. mish tidak pernah menghapus, memindahkan, atau mengedit file yang dipindai, dan v1 tidak menyediakan operasi destruktif apa pun. Snapshot ditulis ke direktori datanya sendiri dan tidak ke tempat lain.",
      },
      memory: {
        q: "Berapa banyak memori yang dipakai sebuah pemindaian?",
        a: "Pemindai mengalirkan node ke disk dengan state yang sebanding dengan kedalaman, bukan jumlah file. Target desainnya di bawah 512 MB untuk 50 juta file, dan di bawah 1 GB untuk seluruh stack. Ukur pohon Anda sendiri sebelum menjalankan 50 juta file.",
      },
      root: {
        q: "Apakah saya butuh root?",
        a: "Untuk pemindaian seluruh sistem file, ya, atau CAP_DAC_READ_SEARCH. Memasang jalur yang lebih sempit sebagai hanya-baca bisa dilakukan tanpa akses luas.",
      },
      rootless: {
        q: "Bagaimana dengan Docker rootless atau Podman?",
        a: "Tampilan Docker melaporkan tidak tersedia. Pemindai, indeks, dan semua tampilan lain tetap berjalan. Docker bersifat opsional.",
      },
      auth: {
        q: "Apakah ada autentikasi?",
        a: "Tidak di v1. Ikat ke localhost atau tempatkan di balik reverse proxy dengan TLS. Jangan buka port 9543 langsung ke internet.",
      },
      platforms: {
        q: "Platform apa saja yang didukung?",
        a: "Linux adalah target utama dan memiliki jalur cepat. Pemindai portabel dapat dibangun di macOS dan Windows; jalur Linux-lah yang dioptimalkan.",
      },
      update: {
        q: "Bagaimana cara memperbarui?",
        a: "Jalankan git pull, lalu docker compose up -d --build. Snapshot tetap tersimpan di volume mish-data.",
      },
      scripts: {
        q: "Bisakah saya mengkuerinya dari skrip?",
        a: "Bisa. Setiap perintah CLI menghasilkan JSON dengan --json, dan daemon menyediakan soket JSON-RPC berversi. REST API mencerminkannya untuk klien web.",
      },
    },
  },
  footer: {
    title: "Arahkan ke sebuah disk.",
    srTitle: "Footer situs",
    tagline: "Indeks disk tanpa antarmuka yang cepat, bisa Anda telusuri di browser.",
    colophon:
      "Ditata dengan Supreme dan Azeret Mono. Dibangun dengan Rust, Bun, Svelte, dan Astro.",
    groups: {
      product: {
        title: "Produk",
        links: { why: "Mengapa", views: "Tampilan", install: "Instalasi" },
      },
      docs: {
        title: "Dokumentasi",
        links: {
          overview: "Ikhtisar",
          gettingStarted: "Memulai",
          installation: "Instalasi",
          webUi: "UI web",
        },
      },
      reference: {
        title: "Referensi",
        links: { cli: "CLI", api: "API", architecture: "Arsitektur", security: "Keamanan" },
      },
      project: {
        title: "Proyek",
        links: {
          github: "GitHub",
          changelog: "Catatan perubahan",
          license: "Lisensi",
          issues: "Isu",
        },
      },
    },
  },
  notFound: {
    title: "Halaman tidak ditemukan",
    description: "Jalur ini tidak ada di indeks mish. Kembali ke peta atau buka dokumentasi.",
    heading: "Jalur ini tidak ada di indeks.",
    lede: "Halaman yang Anda minta tidak ada di snapshot ini. Petanya masih di sini, dan dokumentasi memuat setiap tampilan, perintah, dan endpoint.",
    back: "Kembali ke peta",
    docs: "Buka dokumentasi",
  },
};

export default id;
