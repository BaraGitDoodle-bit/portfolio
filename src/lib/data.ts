export const profile = {
  name: "Nur Toha Mubarak",
  alias: "Bara",
  title: "AI Builder · Vibe Coder",
  tagline: "Eksperimen AI dari Poco F4 — modal gratisan, ship yang nyata.",
  blurb:
    "Gw bukan engineer dan bukan ahli — cuma orang yang suka AI dan rajin eksperimen. Bot, agent, image, video, musik, web — semua gw rakit dari HP pakai AI co-pilot. Sekarang gw fokus jadi AI Operator: bangun dan jalanin sistem agent yang kerja sendiri.",
  location: "Jakarta Utara · Bekasi · Indonesia",
  available: true,
  pronouns: "He/Him",
  email: "tohamubarak110@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/nur-toha-mubarak-b8329a280",
    instagram: "https://www.instagram.com/al_baraaa02",
    tiktok: "https://www.tiktok.com/@baradoodle",
    threads: "https://www.threads.com/@al_baraaa02",
    github: "https://github.com/BaraGitDoodle-bit",
  },
};

export const services = [
  {
    title: "AI Visual Pack",
    subtitle: "Image · Video · Musik",
    pitch:
      "Bundle visual buat brand kecil, content creator, atau UMKM yang mau output professional tanpa hire designer + videographer + composer. Semua gw generate pakai model AI top tier.",
    details: [
      "Image asset: logo, IG carousel, banner, illustration",
      "Video promo / story 8–30 detik (VEO 3 / alternatif)",
      "Background music original (Lyria 3 / alternatif)",
      "Format ready post · 9:16 · 1:1 · 16:9",
    ],
    cta: "Diskusi visual",
    icon: "visual",
    accent: "amber",
  },
  {
    title: "Personal AI Bot",
    subtitle: "Telegram · WhatsApp · Discord",
    pitch:
      "Bikin bot custom buat customer service, FAQ auto-reply, lead capture, atau personal automation. Deploy di VPS gratisan atau cloud-only — pilih yang paling cocok sama use case lo.",
    details: [
      "Bot Telegram / WhatsApp / Discord",
      "Custom flow + brand voice lo",
      "Hosted di Oracle Free Tier / Telegram-only",
      "Dokumentasi cara update sendiri",
    ],
    cta: "Diskusi bot",
    icon: "bot",
    accent: "info",
  },
  {
    title: "Mobile-First Vibe Web",
    subtitle: "Landing · Portfolio · Linktree",
    pitch:
      "Single-page website yang ringan, kebuka cepet di HP, dan gampang lo update sendiri. Cocok buat personal brand, bisnis kecil, atau buat bridge dari sosial media ke produk.",
    details: [
      "Custom design — bukan template Wix",
      "Deploy gratisan di Cloudflare Pages / Vercel",
      "Update konten via 1 file (gw kasih cara)",
      "SEO + meta tag + Open Graph siap share",
    ],
    cta: "Diskusi web",
    icon: "web",
    accent: "success",
  },
];

export const experience = [
  {
    role: "Independent AI Operator",
    company: "Independent",
    via: undefined, // Experience.tsx reads e.via; field must exist for type-check (renders nothing when falsy)
    location: "Jakarta Utara, Indonesia · Remote",
    period: "Nov 2025 – sekarang",
    duration: "1 thn 1 bln",
    bullets: [
      "Bangun dan jalanin sistem multi-agent harian: agent workflow, MCP tool-calling, RAG, prompt engineering + evaluasi.",
      "Learning platform (CPNS prep) — React + TypeScript + Vite, bank 150 soal, exam engine, spaced repetition, deploy di Cloudflare Pages. Demo on request.",
      "Autonomous content pipeline — multi-agent: scripting, voiceover, motion graphics (Remotion), compliance check, distribusi terjadwal ke Meta, dengan human-in-the-loop approval gate. Jalan tiap hari.",
    ],
    skills: [
      "AI Agent Orchestration",
      "Python",
      "React + TypeScript",
      "MCP + Tool Calling",
      "Prompt Engineering",
      "Linux/VPS",
      "Docker",
    ],
  },
];

export const education = [
  {
    school: "SMAN 110 Jakarta Utara",
    field: "Social Sciences",
    period: "Aug 2018 – May 2021",
    extra:
      "Futsal, Composting, Badminton, Music Band, Volunteer Jakarta Marathon 2022",
  },
];

export const certifications = [
  {
    title: "Certificate of Completion: Claude 101",
    issuer: "Anthropic",
    issued: "April 2026",
    skills: ["Prompting yang Akurat", "Anthropic Claude"],
    credId: "mu9msrepzhp4",
  },
];

export const skills = {
  primary: [
    "Vibe Coding",
    "Prompt Engineering",
    "AI Agent Orchestration",
    "Mobile-first Dev",
    "Next.js / React",
    "Python",
    "TypeScript",
  ],
  ai: [
    "Anthropic Claude",
    "Devin AI",
    "Manus AI",
    "Groq",
    "Hugging Face",
    "Vertex AI",
    "Ollama (self-host)",
    "Goose CLI",
    "Aider",
  ],
  media: [
    "Nano Banana Pro",
    "VEO 3 (video gen)",
    "Lyria 3 (music gen)",
    "Ideogram",
    "ChatGPT (image)",
    "Canva mobile",
  ],
  hse: [
    "EHS / K3",
    "Fire Safety",
    "Hot Work Permit",
    "Hazard Identification",
    "Emergency Response",
    "JSA / HIRARC",
  ],
};

export const projects = [
  {
    title: "SaudaDesk",
    role: "Solo Build · Hackathon",
    year: "2026",
    blurb:
      "Agentic WhatsApp order desk buat distributor India (Infer-a-Thon Track 1): intake teks, voice note, foto chit tulisan tangan, dan PDF PO dalam Hinglish + Marathi → order terstruktur, fuzzy-match katalog, cek stok & kredit, balasan dalam bahasa pembeli, guard cek tiap pesan sebelum terkirim. Demo 5/5 kasus cocok, 19/19 unit test, Apache 2.0. Data sintetis; verifikasi SIE live masih pending.",
    stack: ["Python", "Superlinked SIE", "GLiNER", "Qwen3", "Apache 2.0"],
    link: "https://github.com/BaraGitDoodle-bit/saudaDesk",
    tag: "AI Agent",
    accent: "amber",
  },
  {
    title: "InboxTriage",
    role: "Solo Build · Automation Demo",
    year: "2026",
    blurb:
      "Triase inbox otomatis: klasifikasi Lead/Billing/Support/Spam/Newsletter, set prioritas, draft balasan yang aman — urusan uang tidak pernah di-draft otomatis, selalu eskalasi ke manusia. 8 email sintetis, 6/6 test lolos. Dijual sebagai jasa setup triase inbox buat bisnis kecil.",
    stack: ["Python", "Stdlib only", "JSON"],
    link: "https://github.com/BaraGitDoodle-bit/portfolio/tree/main/demos/inboxtriage",
    tag: "Automation",
    accent: "info",
  },
  {
    title: "FollowUpFlow",
    role: "Solo Build · Automation Demo",
    year: "2026",
    blurb:
      "Penjadwal follow-up prospek: aturan stage (baru 1 hari, quoted 3 hari, negosiasi 2 hari, stop setelah 14 hari tanpa balasan), draft pesan cuma buat prospek yang jatuh tempo — tidak ada pesan yang terkirim otomatis. 8 prospek sintetis, 5 jatuh tempo, pipeline Rp6.150.000, 5/5 test lolos.",
    stack: ["Python", "Stdlib only", "CSV"],
    link: "https://github.com/BaraGitDoodle-bit/portfolio/tree/main/demos/followupflow",
    tag: "Automation",
    accent: "success",
  },
  {
    title: "SpendLens",
    role: "Solo Build · Automation Demo",
    year: "2026",
    blurb:
      "Analisis CSV pengeluaran buat toko kecil: kategorisasi keyword, total per kategori, flag duplikat, baris yang tidak dikenali dilaporkan — tidak ditebak. 14 baris sintetis, total Rp953.000, 5/5 test lolos.",
    stack: ["Python", "Stdlib only", "CSV"],
    link: "https://github.com/BaraGitDoodle-bit/portfolio/tree/main/demos/spendlens",
    tag: "Automation",
    accent: "amber",
  },
  {
    title: "Doodle Jakarta",
    role: "Founder · Content Brand",
    year: "2026",
    blurb:
      "Hand-drawn Jakarta illustration + Gen Z emotional validation, distribusi TikTok / IG / Threads. Monetisasi via Trakteer (50 wallpaper pack). Project terbaru gw, lagi fase early traction.",
    stack: ["Ideogram", "Canva", "Trakteer", "Mobile-only"],
    link: "https://www.instagram.com/al_baraaa02",
    tag: "Content Brand",
    accent: "amber",
  },
  {
    title: "OpenClaw",
    role: "Personal AI Agent",
    year: "2026",
    blurb:
      "Personal AI agent self-hosted di Oracle Free Tier VPS (1GB RAM), Telegram-controlled, paper-trader Polymarket. Goal: 'second me' yang proactive ngerjain task automation tanpa input manual.",
    stack: ["Termux", "Ollama", "Telegram Bot", "Oracle Cloud"],
    tag: "Infra",
    accent: "info",
  },
  {
    title: "Hermes Agent · Deploy",
    role: "Eksperimen Agent",
    year: "2026",
    blurb:
      "Deploy + tweak Hermes Agent (Nous Research) — open-source AI agent dengan native tool-use (web search, code, calc). Eksperimen capability buat replace beberapa workflow manual gw, plus belajar pattern agent design dari salah satu lab AI paling open di dunia.",
    stack: ["Hermes", "Nous Research", "Open-source", "Self-host"],
    link: "https://hermes-agent.nousresearch.com/",
    tag: "AI Agent",
    accent: "amber",
  },
  {
    title: "AllInOne Gems",
    role: "TikTok Affiliate",
    year: "2025",
    blurb:
      "Akun TikTok affiliate buat product hunting + review barang Shopee/TikTok Shop. Currently idle — sedang re-posisi konten setelah belajar dari Doodle Jakarta yang lebih traksi.",
    stack: ["TikTok", "Shopee Affiliate", "Mobile-only"],
    link: "https://www.tiktok.com/@allinone.gems",
    tag: "Affiliate",
    accent: "success",
  },
  {
    title: "JSA Builder AI",
    role: "Solo Build · Internal",
    year: "2025",
    blurb:
      "AI tool internal buat generate Job Safety Analysis (JSA) yang tailored ke hazard lapangan. Dipakai gw sendiri buat speed-up dokumentasi audit HSE. Output PDF field-ready.",
    stack: ["Python", "LLM", "PDF Export"],
    tag: "HSE × AI",
    accent: "amber",
  },
  {
    title: "Nganggur Produktif",
    role: "Free Resource",
    year: "2025",
    blurb:
      "Free ebook end-to-end (PDF, social asset, QR distribution) buat anak muda Indonesia yang lagi nganggur. Distribusi altruistik — 0 monetization, 100% tujuan ngebantu komunitas.",
    stack: ["Python", "Distribution", "Indonesian"],
    tag: "Free Resource",
    accent: "success",
  },
  {
    title: "Career On Fire",
    role: "Brand · Active",
    year: "2025",
    blurb:
      "Gumroad brand buat career systems, job hunting playbook, productivity. Positioning: systems over hustle. Targeting fresh grad + early career profesional Indonesia.",
    stack: ["Gumroad", "X", "Pinterest", "Medium"],
    tag: "Digital Product",
    accent: "info",
  },
];

export const stats = [
  { value: "11", label: "Project shipped" },
  { value: "3+", label: "AI agent stack" },
  { value: "0", label: "Modal API berbayar" },
  { value: "100%", label: "Built from HP" },
];

export const testimonials: { quote: string; name: string; role: string }[] = [];
