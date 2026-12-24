// What the computer in the room shows.

// My profile. The song comes from app/api/now-playing.
export const spotifyProfile = { name: "arzaka", picture: "/assets/spotify-profile.webp", url: "https://open.spotify.com/user/ree0npozn9d6xtwbrpv5imkne" };

// Posters are in public/assets/posters: 320x480, 1200x675 for a wide one, and 1200x500 for what I am watching now
export const watchingNow = { title: "Loki", year: 2021, poster: "loki-wide", url: "https://www.tvmaze.com/shows/41007/loki" };

export const recentlyWatched = [
  { title: "Avengers: Doomsday", year: 2026, poster: "avengers-doomsday", url: "https://en.wikipedia.org/wiki/Avengers:_Doomsday" },
  { title: "Clayface", year: 2026, poster: "clayface", url: "https://en.wikipedia.org/wiki/Clayface_(film)" },
  { title: "The Queen's Gambit", year: 2020, poster: "the-queens-gambit-wide", url: "https://www.tvmaze.com/shows/41428/the-queens-gambit", wide: true },
];

export const shelves = [
  {
    heading: "Favorite movies",
    titles: [
      { title: "The Green Mile", year: 1999, poster: "the-green-mile" },
      { title: "Her", year: 2013, poster: "her" },
      { title: "8 Mile", year: 2002, poster: "8-mile" },
      { title: "A Time to Kill", year: 1996, poster: "a-time-to-kill" },
      { title: "Marty Supreme", year: 2025, poster: "marty-supreme" },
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
  "The Odyssey", "Your Mother Your Mother Your Mother", "I Swear", "The Shawshank Redemption", "Good Will Hunting", "The Truman Show",
  "The Silence of the Lambs", "Catch Me If You Can", "Spirited Away",
  "Project Hail Mary", "Marty Supreme", "Sore: A Wife from the Future", "The Siege at Thorn High", "Wolf Man", "A Brother and 7 Siblings",
  "Nosferatu", "The Substance", "Oppenheimer", "Evil Dead Rise", "Glass Onion", "Jakarta vs Everybody",
  "Knives Out", "Joker", "Midsommar", "Bohemian Rhapsody", "Satan's Slaves", "Marlina the Murderer in Four Acts",
  "Interstellar", "Love, Rosie", "Whiplash", "The Wolf of Wall Street", "Her", "The Social Network",
  "Inception", "Shutter Island", "Macabre", "The Pursuit of Happyness", "Eternal Sunshine of the Spotless Mind", "8 Mile",
  "Memento", "The Green Mile", "A Time to Kill", "The Basketball Diaries", "Forrest Gump", "What's Eating Gilbert Grape",
];

// Pictures are in public/assets/games: 320x480, and 1000x500 for the wide one. app is the number in the Steam address
export const games = [
  { title: "EA Sports FC 26", year: 2025, studio: "EA Canada and EA Romania", image: "ea-fc-26", app: 3405690 },
  { title: "Mafia II", year: 2010, studio: "2K Czech", image: "mafia-2", app: 50130 },
  { title: "The Witcher 3: Wild Hunt", year: 2015, studio: "CD Projekt Red", image: "the-witcher-3", app: 292030 },
  { title: "Resident Evil 2", year: 2019, studio: "Capcom", image: "resident-evil-2", app: 883710 },
  { title: "Portal 2", year: 2011, studio: "Valve", image: "portal-2", app: 620 },
  { title: "Growtopia", year: 2013, studio: "Robinson Technologies and Hamumu Software", image: "growtopia", app: 866020 },
  { title: "Dave the Diver", year: 2023, studio: "Mintrocket", image: "dave-the-diver", app: 1868140 },
];

// From my Letterboxd, by the title in watched. No words means it is better read over there.
export const reviews = {
  "The Social Network": { stars: 5, film: "the-social-network", words: "jenius bgt si mark zukerbek jadi pengen jadi mark zukerbek ngikutin kesuksesan mark zukerberk di bidang ilmu komputer" },
  "Marty Supreme": { stars: 5, film: "marty-supreme", words: "terlalu chaos untuk sebuah film pingpong" },
  "Project Hail Mary": { stars: 4.5, film: "project-hail-mary", words: "kayaknya ekspektasi gue ketinggian BUT OVERALL a good movie" },
  Midsommar: { stars: 4.5, film: "midsommar", words: "udah lama sih nontonnya dulu, jujur agak chaos tapi paham sihhhhh aluurrrnyaa" },
  Her: { stars: 5, film: "her", words: "Really predicts what's going on nowadays with AI. A fan of the soundtrack. Rewatched it many times and still doesn't find the flaw. What a masterpiece" },
  "A Time to Kill": { stars: 5, film: "a-time-to-kill-1996", words: "A really powerful ending. There's so much hideous things for letting radicals doing their things. Heartwarming!" },
  Nosferatu: { stars: 4.5, film: "nosferatu-2024", words: "Used to hate medieval movies. But this one delivers chills real good." },
  "The Green Mile": { stars: 5, film: "the-green-mile" },
  "8 Mile": { stars: 5, film: "8-mile" },
  "Bohemian Rhapsody": { stars: 4.5, film: "bohemian-rhapsody" },
};

// The pictures are in computer.css
export const wallpapers = { suit: "Black suit", day: "Jakarta by day", night: "Jakarta by night", paws: "Cats" };
