// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ⚡ QUICK START - 5 THINGS TO CHANGE FIRST
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 1. identity.name      → Your full name
// 2. identity.bio       → A short, catchy bio
// 3. projects           → Add your real projects
// 4. social             → Update your social links
// 5. contact.email      → Your real email address
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const portfolioData = {

  // ─────────────────────────────────────────
  // IDENTITAS DIRI — Ganti dengan data kamu
  // ─────────────────────────────────────────
  identity: {
    name: "Adib Diabi",               // ← Ganti dengan nama lengkap kamu
    tagline: "FULL STACK DEVELOPER", // ← Profesi/tagline kamu
    subtitle: "I build everything for my passion", // ← Kalimat pendek tentang kamu
    bio: "Seorang pelajar yang mendedikasikan diri di dunia teknologi dan siap menerima job apapun", // ← Bio kamu
    avatar: "./assets/avatar-placeholder.svg", // ← Path foto kamu (jpg/png/svg)
    location: "Jakarta, Indonesia",  // ← Lokasi kamu
    email: "Diabi.xml@email.com",      // ← Email kamu
    available: true,                 // ← true = tampil badge "Available for work"
  },

  // ─────────────────────────────────────────
  // NAVIGASI — Ganti label jika perlu
  // ─────────────────────────────────────────
  nav: {
    logo: "Diabi.xml",            // ← Teks logo navbar
    links: [                         // ← Tambah/hapus link navigasi
      { label: "HOME",     href: "#hero" },
      { label: "ABOUT",    href: "#about" },
      { label: "SKILLS",   href: "#skills" },
      { label: "PROJECTS", href: "#projects" },
      { label: "HOBBIES",  href: "#hobbies" },
      { label: "CONTACT",  href: "#contact" },
    ]
  },

  // ─────────────────────────────────────────
  // BAHASA PEMROGRAMAN — DINAMIS ⭐
  // Tambah objek baru untuk menambah bahasa
  // ─────────────────────────────────────────
  programmingLanguages: [
    {
      name: "JavaScript",     // ← Nama bahasa
      icon: "🟨",            // ← Emoji atau path icon
      level: 90,             // ← 0-100, mengisi progress bar
      years: 4,              // ← Berapa tahun pengalaman
      color: "#f7df1e",      // ← Warna accent untuk item ini
      category: "language"   // ← "language" | "framework" | "tool"
    },
    {
      name: "Python",
      icon: "🐍",
      level: 80,
      years: 3,
      color: "#3572A5",
      category: "language"
    },
    {
      name: "TypeScript",
      icon: "🔷",
      level: 75,
      years: 2,
      color: "#3178c6",
      category: "language"
    },
    {
      name: "React",
      icon: "⚛️",
      level: 85,
      years: 3,
      color: "#61dafb",
      category: "framework"
    },
    {
      name: "Node.js",
      icon: "🟢",
      level: 78,
      years: 3,
      color: "#68a063",
      category: "framework"
    },
    {
      name: "Docker",
      icon: "🐳",
      level: 65,
      years: 2,
      color: "#2496ed",
      category: "tool"
    },
    // ← Tambahkan lebih banyak di sini dengan format yang sama
  ],

  // ─────────────────────────────────────────
  // HOBI — DINAMIS ⭐
  // Tambah/hapus objek untuk menambah hobi
  // ─────────────────────────────────────────
  hobbies: [
    {
      name: "Gaming",              // ← Nama hobi
      icon: "🎮",                 // ← Emoji icon
      description: "Pecinta RPG dan strategy games, suka explore open world.", // ← Deskripsi singkat
      tags: ["RPG", "Strategy", "Open World"], // ← Tag/kategori hobi
      color: "#c084fc"            // ← Warna accent card
    },
    {
      name: "Music Production",
      icon: "🎵",
      description: "Bikin beat dan lo-fi musik di waktu luang.",
      tags: ["Lo-Fi", "Electronic", "DAW"],
      color: "#22d3ee"
    },
    {
      name: "Photography",
      icon: "📸",
      description: "Street photography dan landscape saat traveling.",
      tags: ["Street", "Landscape", "Portrait"],
      color: "#a855f7"
    },
    {
      name: "Reading",
      icon: "📚",
      description: "Sci-fi novels dan tech books favorit saya.",
      tags: ["Sci-Fi", "Technology", "Philosophy"],
      color: "#7c3aed"
    },
    // ← Tambahkan hobi baru di sini
  ],

  // ─────────────────────────────────────────
  // PROJECTS — Ganti dengan project kamu
  // ─────────────────────────────────────────
  projects: [
    {
      title: "NeoShop",                        // ← Nama project
      description: "E-commerce platform dengan real-time inventory.", // ← Deskripsi
      tags: ["React", "Node.js", "MongoDB"],   // ← Tech stack yang dipakai
      image: "https://via.placeholder.com/600x400/0e0e1c/c084fc?text=NeoShop", // ← Path screenshot (kosongkan untuk placeholder)
      liveUrl: "https://example.com",          // ← Link demo live
      githubUrl: "https://github.com/johndoe/neoshop", // ← Link GitHub
      featured: true,                          // ← true = tampil di featured section
      status: "live"                           // ← "live" | "wip" | "archived"
    },
    {
      title: "CipherChat",
      description: "End-to-end encrypted messaging app.",
      tags: ["Vue.js", "WebSockets", "Rust"],
      image: "https://via.placeholder.com/600x400/0e0e1c/22d3ee?text=CipherChat",
      liveUrl: "",
      githubUrl: "https://github.com/johndoe/cipherchat",
      featured: true,
      status: "wip"
    },
    {
      title: "CyberDeck",
      description: "A terminal-based dashboard for system monitoring.",
      tags: ["Go", "TermUI", "Linux"],
      image: "https://via.placeholder.com/600x400/0e0e1c/a855f7?text=CyberDeck",
      liveUrl: "",
      githubUrl: "https://github.com/johndoe/cyberdeck",
      featured: false,
      status: "archived"
    },
    // ← Tambahkan project baru di sini
  ],

  // ─────────────────────────────────────────
  // SOCIAL LINKS — Ganti URL dengan milikmu
  // ─────────────────────────────────────────
  social: {
    github: "https://github.com/johndoe",       // ← GitHub kamu (kosongkan jika tidak ada)
    linkedin: "https://linkedin.com/in/johndoe",// ← LinkedIn kamu
    twitter: "https://twitter.com/johndoe",     // ← Twitter/X kamu
    instagram: "",                              // ← Instagram (kosongkan jika tidak ada)
    youtube: "",                                // ← YouTube (kosongkan jika tidak ada)
  },

  // ─────────────────────────────────────────
  // HERO CTA BUTTONS — Ganti teks jika perlu
  // ─────────────────────────────────────────
  heroCta: {
    primary:   { label: "VIEW PROJECTS", href: "#projects" }, // ← Tombol utama hero
    secondary: { label: "CONTACT ME",    href: "#contact" },  // ← Tombol kedua hero
  },

};
