export const profile = {
  // Short name for headers, full name for detail spots.
  short: "Arzaka Raffan",
  name: "Arzaka Raffan Mawardi",
  role: "Web and game developer",
  city: "Depok, ID",
  email: "arzakaraffan@gmail.com",
  site: "https://arzakaraffan.me",
  // TODO: set to "/cv.pdf" once the PDF is in public/; the CV links stay hidden until then
  cv: null,
  portrait: "/assets/portrait.jpeg",
  // TODO: swap for the games subdomain once it's live
  gamesUrl: "https://heisenbergers.itch.io/",
  socials: [
    { label: "GitHub", url: "https://github.com/ArzakaRaffan/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/arzakaraffan/" },
    { label: "itch.io", url: "https://heisenbergers.itch.io/" },
  ],
};

export const toolkit = [
  ["Frontend", "Next.js, React, TypeScript, Tailwind"],
  ["Backend", "Django, Spring Boot, Node.js, PostgreSQL"],
  ["Infra", "Docker, AWS, Kubernetes, Git"],
  ["Games", "Godot, Aseprite, Figma"],
];

export const projects = [
  {
    title: "Trackster", figure: "phone", kind: "Web", year: 2026, solo: true,
    desc: "Personal finance that fills itself in. Bank emails become a live daily budget, reports, and an AI advisor.",
    stack: "Next.js, NestJS, Postgres",
    img: "/assets/projects/trackster.png",
    video: "/assets/projects/trackster.mp4",
    url: "https://trackster.dev",
  },
  {
    title: "Routster", figure: "router", kind: "Web", year: 2026, solo: true,
    desc: "One API key for DeepSeek, Claude, GPT, Gemini and dozens more models. Prepaid in Rupiah, topped up with QRIS.",
    stack: "FastAPI, SQLite",
    img: "/assets/projects/routster.png",
    url: "https://routster.trackster.dev",
  },
  {
    title: "Chesster", figure: "knight", kind: "Web", year: 2026, solo: true,
    desc: "A chess course that plays like a game, taking beginners from 400 to 1000 ELO. Lessons, Lichess puzzles, bots, and live games against people.",
    stack: "JavaScript, Node.js, Stockfish",
    img: "/assets/projects/chesster.png",
    url: "https://chess.trackster.dev",
  },
  {
    title: "Letterboxd Roast", figure: "roast", kind: "Web", year: 2026, solo: true,
    desc: "Enter a Letterboxd username and let Claude judge your personality from your watch history.",
    stack: "Next.js, Anthropic API",
    img: "/assets/projects/letterboxd-roast.png",
    video: "/assets/projects/letterboxd-roast.mp4",
    url: "https://letterboxd-roast.vercel.app/",
  },
  {
    title: "Let Meow Out", figure: "cat", kind: "Game", year: 2026, solo: false,
    award: "Champion, Garena GJ3 '26",
    desc: "A cat got stuck inside a handheld console. Your job is to get it out. Cozy pixel puzzler.",
    stack: "Godot, Aseprite",
    img: "/assets/projects/let-meow-out.png",
    video: "/assets/projects/let-meow-out.mp4",
    url: "https://viscasa.itch.io/let-meow-out",
  },
  {
    title: "Let Neigh Out", figure: "horse", kind: "Game", year: 2026, solo: false,
    award: "Champion, Garena GJ3 '26",
    desc: "A reskin of Let Meow Out, shown at Harmoni Imlek Nusantara in Lapangan Banteng, Jakarta.",
    stack: "Godot, Aseprite",
    img: "/assets/projects/let-neigh-out.png",
    video: "/assets/projects/let-neigh-out.mp4",
    url: "https://samueltaniel.itch.io/let-neigh-out",
  },
  {
    title: "Alien Brawl", figure: "alien", kind: "Game", year: 2025, solo: false,
    award: "1st Runner-up, Garena GJ2 '25",
    desc: "Two players, one couch, one purple planet. My first finished game, still my favorite.",
    stack: "Godot, Aseprite",
    img: "/assets/projects/alien-brawl.png",
    video: "/assets/projects/alien-brawl.mp4",
    url: "https://viscasa.itch.io/alien-brawl",
  },
  {
    title: "Gallery Fasilkom", figure: "gallery", kind: "Web", year: 2024, solo: false,
    desc: "A portfolio platform for Fasilkom UI students. SSO login, uploads, and a full review pipeline.",
    stack: "Next.js, Django, Postgres",
    img: "/assets/projects/gallery-fasilkom.png",
    url: "https://staging-gallery.ppl.cs.ui.ac.id/inventory",
    study: {
      overview: "Built across 14 weeks as Proyek Perangkat Lunak (PPL) with a team of five.",
      points: [
        ["Auth & RBAC", "JWT cookie auth and a three-tier permission system (Mahasiswa, Dosen, Admin), enforced in DRF permission classes and serializers."],
        ["Testing", "Unit and integration tests with pytest and the DRF client. 95% line coverage, reported on every PR."],
        ["Observability", "Prometheus metrics, Grafana dashboards for latency and errors, Sentry on frontend and backend."],
      ],
      outcomes: ["Passed SonarQube quality gate", "Zero auth regressions across sprints", "Full Prometheus, Grafana, Sentry stack live"],
    },
  },
  {
    title: "UI Women in Business", figure: "briefcase", kind: "Web", year: 2024, solo: true,
    desc: "Marketing site for the UIWIB student community. Built to feel like a brand, not a club page.",
    stack: "Next.js, TypeScript",
    img: "/assets/projects/uiwib.png",
    video: "/assets/projects/uiwib.mp4",
    url: "https://uiwomeninbusiness.com",
  },
  {
    title: "Soul Swap", figure: "robot", kind: "Game", year: 2025, solo: true,
    desc: "Solo jam submission for my Game Development course. About swapping souls between robots.",
    stack: "Godot, Aseprite",
    img: "/assets/projects/soul-swap.png",
    video: "/assets/projects/soul-swap.mp4",
    url: "https://heisenbergers.itch.io/soulswap",
  },
  {
    title: "MIL Arcade", figure: "arcade", kind: "Game", year: 2025, solo: false,
    desc: "Built for the UNESCO Youth Hackathon 2025. A small arcade game about media literacy.",
    stack: "Godot, Figma",
    img: "/assets/projects/mil-arcade.png",
    url: "https://heisenbergers.itch.io/mil-unesco",
  },
  {
    title: "CleaNet", figure: "megaphone", kind: "Game", year: 2025, solo: false,
    desc: "A little hero with a megaphone, cleaning up a circuit-board world.",
    stack: "Godot, Aseprite",
    img: "/assets/projects/cleanet.png",
    video: "/assets/projects/cleanet.mp4",
    url: "https://heisenbergers.itch.io/cleanet",
  },
  {
    title: "Adit & The Miraculous Toad", figure: "toad", kind: "Game", year: 2025, solo: false,
    desc: "A cozy 2D adventure in Bahasa Indonesia about a boy, a frog, and a journey worth taking.",
    stack: "Godot, Aseprite",
    img: "/assets/projects/adit.png",
    url: "https://heisenbergers.itch.io/adit-and-the-miraculous-toad-the-green-journey",
  },
];

export const highlights = [
  { label: "Garena Game Jam 3", meta: "2026, Let Meow Out / Let Neigh Out", kind: "Champion" },
  { label: "Garena Game Jam 2", meta: "2025, Alien Brawl", kind: "Runner-up" },
  { label: "Petualangan Tala", meta: "Mobile game, registered IP", kind: "Patent",
    url: "https://drive.google.com/file/d/1CJa9TDeLwPko_W6lw1vGPO3N-y3sVLle/view?usp=drivesdk" },
  { label: "DPR Majalah Parlementaria", meta: "Nov 2022, Article writer", kind: "Published",
    url: "https://drive.google.com/drive/folders/1JF_YeaTyjocJcUVOSI3sVzgIfYS2Z3IS" },
];

export const experience = [
  {
    role: "Commercial Claim Automation Intern", org: "Asuransi Astra", date: "Nov 2026 - Feb 2027", figure: "umbrella",
    desc: "Automation for commercial property claims.",
  },
  {
    role: "Fullstack Developer Intern", org: "REI Sistem", date: "Jul 2026 - Dec 2026", figure: "books",
    desc: "Mainly worked on REI Academy.", link: ["reiacademy.id", "https://reiacademy.id"],
  },
  {
    date: "2024 - Now", role: "Game Development", org: "RISTEK Fasilkom UI", figure: "gamepad",
    subs: [["Director", "Feb 2026 - Now"], ["Lead", "Mar 2025 - Feb 2026"], ["Member", "Mar 2024 - Mar 2025"]],
  },
  { date: "2025 - Now", role: "Master Teacher", org: "Ruangguru", figure: "blackboard" },
  {
    date: "2025 - Now", role: "Teaching Assistant", org: "Fasilkom UI", figure: "tree",
    subs: [["Intro to Software Security", "Feb 2026 - Now"], ["Data Structures & Algorithms", "Jul 2025 - Jan 2026"], ["Intro to Computer Organization", "Jul 2025 - Jan 2026"]],
  },
  {
    date: "2024 - 2025", role: "Art & Culture", org: "BEM Fasilkom UI", figure: "angklung",
    subs: [["Head Deputy", "Mar 2025 - Dec 2025"], ["Staff", "Jun 2024 - Dec 2024"]],
  },
  { date: "2023", role: "Project Officer", org: "Gelar Karya Fasilkom UI", figure: "tent" },
  { date: "2022 - 2025", role: "Political Journalist", org: "kataindonesia.com", figure: "typewriter" },
];
