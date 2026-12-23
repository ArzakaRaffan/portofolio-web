// What the computer in the room shows.

// My profile. The song comes from app/api/now-playing.
export const spotifyProfile = { name: "arzaka", picture: "/assets/spotify-profile.webp", url: "https://open.spotify.com/user/ree0npozn9d6xtwbrpv5imkne" };

// Posters are in public/assets/posters: 320x480, and 1200x675 for a wide one
export const recentlyWatched = [
  { title: "Clayface", year: 2026, poster: "clayface", url: "https://en.wikipedia.org/wiki/Clayface_(film)" },
  { title: "The Queen's Gambit", year: 2020, poster: "the-queens-gambit-wide", url: "https://www.tvmaze.com/shows/41428/the-queens-gambit", wide: true },
];

export const shelves = [
  {
    heading: "Favorite movies",
    titles: [
      { title: "The Green Mile", year: 1999, poster: "the-green-mile", url: "https://letterboxd.com/arzakaraffan/film/the-green-mile/" },
      { title: "Her", year: 2013, poster: "her", url: "https://letterboxd.com/arzakaraffan/film/her/" },
      { title: "8 Mile", year: 2002, poster: "8-mile", url: "https://letterboxd.com/arzakaraffan/film/8-mile/" },
      { title: "A Time to Kill", year: 1996, poster: "a-time-to-kill", url: "https://letterboxd.com/arzakaraffan/film/a-time-to-kill-1996/" },
      { title: "Marty Supreme", year: 2025, poster: "marty-supreme", url: "https://letterboxd.com/arzakaraffan/film/marty-supreme/" },
    ],
  },
  {
    heading: "Favorite series",
    titles: [
      { title: "The Queen's Gambit", year: 2020, poster: "the-queens-gambit", url: "https://www.tvmaze.com/shows/41428/the-queens-gambit" },
      { title: "Narcos", year: 2015, poster: "narcos", url: "https://www.tvmaze.com/shows/2705/narcos" },
      { title: "Suits", year: 2011, poster: "suits", url: "https://www.tvmaze.com/shows/172/suits" },
      { title: "Breaking Bad", year: 2008, poster: "breaking-bad", url: "https://www.tvmaze.com/shows/169/breaking-bad" },
      { title: "Better Call Saul", year: 2015, poster: "better-call-saul", url: "https://www.tvmaze.com/shows/618/better-call-saul" },
    ],
  },
];

// In the order of watched.webp, which has 12 posters of 100x150 in a row
export const watched = [
  "Project Hail Mary", "Marty Supreme", "Sore: A Wife from the Future", "The Siege at Thorn High", "Wolf Man", "A Brother and 7 Siblings",
  "Nosferatu", "The Substance", "Oppenheimer", "Evil Dead Rise", "Glass Onion", "Jakarta vs Everybody",
  "Knives Out", "Joker", "Midsommar", "Bohemian Rhapsody", "Satan's Slaves", "Marlina the Murderer in Four Acts",
  "Interstellar", "Love, Rosie", "Whiplash", "The Wolf of Wall Street", "Her", "The Social Network",
  "Inception", "Shutter Island", "Macabre", "The Pursuit of Happyness", "Eternal Sunshine of the Spotless Mind", "8 Mile",
  "Memento", "The Green Mile", "A Time to Kill", "The Basketball Diaries", "Forrest Gump", "What's Eating Gilbert Grape",
];

export const notes = [
  {
    heading: "Right now",
    lines: [
      "Automating commercial property claims at Asuransi Astra until February 2027.",
      "Teaching at Ruangguru.",
      "Routster after hours.",
      "Last thing I watched: The Queen's Gambit.",
    ],
  },
  {
    heading: "About this room",
    lines: [
      "A Python script draws the room out of small rectangles, once for the day and once for the night.",
      "A train passes behind the window now and then.",
      "Songs in the Spotify window come from what I am actually playing.",
    ],
  },
  {
    heading: "Things to try",
    lines: [
      "Wake the cat on the window sill. It will not like it.",
      "Pull the lamp to change day into night.",
      "Open Fishing and see how many fish the cat can catch.",
    ],
  },
];

// Icons for the apps without a brand, on the same 24 x 24 grid as lib/logos.js
export const drawings = {
  Projects: { hex: "#ffb454", path: "M1 4h9v3h13v13H1zM3 10v2h18v-2z" },
  Fishing: { hex: "#8fa6f2", path: "M5 7h9v2h3v2h2V9h2V7h2v10h-2v-2h-2v-2h-2v2h-3v2H5v-2H3v-2H1v-2h2V9h2zM5 10v2h2v-2z" },
  Notes: { hex: "#fbeadb", path: "M4 1h16v22H4zM7 6v2h10V6zM7 11v2h10v-2zM7 16v2h6v-2z" },
};
