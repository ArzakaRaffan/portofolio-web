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
  gamesUrl: "https://games.arzakaraffan.me",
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
    title: "Trackster", figure: "trackster", year: 2026, solo: true,
    desc: "Personal finance that fills itself in. Bank emails become a live daily budget, reports, and an AI advisor.",
    stack: "Next.js, NestJS, Postgres",
    img: "/assets/projects/trackster.webp",
    video: "/assets/projects/trackster.mp4",
    url: "https://trackster.dev",
  },
  {
    title: "Routster", figure: "routster", year: 2026, solo: true,
    desc: "One API key for DeepSeek, Claude, GPT, Gemini and dozens more models. Prepaid in Rupiah, topped up with QRIS.",
    stack: "FastAPI, SQLite",
    img: "/assets/projects/routster.webp",
    video: "/assets/projects/routster.mp4",
    url: "https://routster.trackster.dev",
  },
  {
    title: "Chesster", figure: "chesster", year: 2026, solo: true,
    desc: "A chess course that plays like a game, taking beginners from 400 to 1000 ELO. Lessons, Lichess puzzles, bots, and live games against people.",
    stack: "JavaScript, Node.js, Stockfish",
    img: "/assets/projects/chesster.webp",
    video: "/assets/projects/chesster.mp4",
    url: "https://chess.trackster.dev",
  },
  {
    title: "Squatch", figure: "squatch", year: 2026, solo: true,
    desc: "A trivia game where everyone says pigeon. Seven questions with loads of right answers, and the rarer yours is, the rarer the creature you spot.",
    stack: "JavaScript, WebGL",
    img: "/assets/projects/squatch.webp",
    video: "/assets/projects/squatch.mp4",
    url: "https://huntsquatch.lol",
  },
  {
    title: "Letterboxd Roast", figure: "roast", year: 2026, solo: true,
    desc: "Enter a Letterboxd username and let Claude judge your personality from your watch history.",
    stack: "Next.js, Anthropic API",
    img: "/assets/projects/letterboxd-roast.webp",
    video: "/assets/projects/letterboxd-roast.mp4",
    url: "https://letterboxd-roast.vercel.app/",
  },
  {
    title: "Gallery Fasilkom", figure: "gallery", year: 2024, solo: false,
    desc: "A portfolio platform for Fasilkom UI students. SSO login, uploads, and a full review pipeline.",
    stack: "Next.js, Django, Postgres",
    img: "/assets/projects/gallery-fasilkom.webp",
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
    title: "UI Women in Business", figure: "uiwib", year: 2024, solo: true,
    desc: "Marketing site for the UIWIB student community. Built to feel like a brand, not a club page.",
    stack: "Next.js, TypeScript",
    img: "/assets/projects/uiwib.webp",
    video: "/assets/projects/uiwib.mp4",
    url: "https://uiwomeninbusiness.com",
  },
];

export const highlights = [
  { label: "Garena Game Jam 3", figure: "garena", meta: "2026, Let Meow Out / Let Neigh Out", kind: "Champion" },
  { label: "Garena Game Jam 2", figure: "garena", meta: "2025, Alien Brawl", kind: "Runner-up" },
  { label: "Petualangan Tala", figure: "gamepad", meta: "Mobile game, registered IP", kind: "Patent",
    url: "https://drive.google.com/file/d/1CJa9TDeLwPko_W6lw1vGPO3N-y3sVLle/view?usp=drivesdk" },
  { label: "DPR Majalah Parlementaria", figure: "books", meta: "Nov 2022, Article writer", kind: "Published",
    url: "https://drive.google.com/drive/folders/1JF_YeaTyjocJcUVOSI3sVzgIfYS2Z3IS" },
];

export const experience = [
  {
    role: "Commercial Claim Automation Intern", figure: "astra", org: "Asuransi Astra", date: "Nov 2026 - Feb 2027",
    desc: "Automation for commercial property claims.",
  },
  {
    role: "Fullstack Developer Intern", figure: "rei", org: "REI Sistem", date: "Jul 2026 - Dec 2026",
    desc: "Mainly worked on REI Academy.", link: ["reiacademy.id", "https://reiacademy.id"],
  },
  {
    date: "2024 - 2026", role: "Game Development", figure: "gamedev", org: "RISTEK Fasilkom UI",
    subs: [["Director", "Feb 2026 - Dec 2026"], ["Lead", "Mar 2025 - Feb 2026"], ["Member", "Mar 2024 - Mar 2025"]],
  },
  { date: "2025 - Now", role: "Master Teacher", figure: "ruangguru", org: "Ruangguru" },
  {
    date: "2025 - 2026", role: "Teaching Assistant", figure: "makara", org: "Fasilkom UI",
    subs: [["Intro to Software Security", "Feb 2026 - Jun 2026"], ["Data Structures & Algorithms", "Jul 2025 - Jan 2026"], ["Intro to Computer Organization", "Jul 2025 - Jan 2026"]],
  },
  {
    date: "2024 - 2025", role: "Art & Culture", figure: "budaya", org: "BEM Fasilkom UI",
    subs: [["Head Deputy", "Mar 2025 - Dec 2025"], ["Staff", "Jun 2024 - Dec 2024"]],
  },
  { date: "2023", role: "Project Officer", figure: "gelar", org: "Gelar Karya Fasilkom UI" },
  { date: "2022 - 2025", role: "Political Journalist", figure: "typewriter", org: "kataindonesia.com" },
];
