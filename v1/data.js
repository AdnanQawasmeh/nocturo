// Sample catalogue for the NOCTURO prototype.
// Videos: public open-licence clips (Blender Foundation open films via W3C / Blender / test-videos.co.uk, MDN CC0).
// Images: picsum.photos placeholders + W3C open-film posters.
const VID = {
  Sintel: "https://download.blender.org/durian/trailer/sintel_trailer-720p.mp4",
  SintelW3: "https://media.w3.org/2010/05/sintel/trailer.mp4",
  Bunny: "https://media.w3.org/2010/05/bunny/trailer.mp4",
  BunnyClip: "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4",
  SintelClip: "https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4",
  Jelly: "https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4",
  Flower: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  Movie: "https://media.w3.org/2010/05/video/movie_300.mp4",
  BunnyHD: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.480p.vp9.webm",
};
const V = (n) => VID[n];
const T = (seed) => (seed.startsWith("http") ? seed : `https://picsum.photos/seed/nocturo-${seed}/600/340`);
const P = (seed, w = 600, h = 340) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

const TITLES = [
  { id: "sintel", title: "Sintel", year: 2010, rating: "PG-13", length: "15m", match: 97, genres: ["Fantasy", "Adventure"], img: T("https://media.w3.org/2010/05/sintel/poster.png"), video: V("Sintel"),
    desc: "A lone young woman searches the frozen wilds for the baby dragon she once rescued — and discovers the cost of the journey." },
  { id: "tears", title: "Iron Requiem", year: 2012, rating: "PG-13", length: "12m", match: 94, genres: ["Sci-Fi", "Action"], img: T("steel"), video: V("SintelW3"),
    desc: "In a future Amsterdam, a band of rebels try to save the world from destructive robots by reliving one painful memory." },
  { id: "bunny", title: "Big Buck Bunny", year: 2008, rating: "G", length: "10m", match: 92, genres: ["Comedy", "Family"], img: T("https://media.w3.org/2010/05/bunny/poster.png"), video: V("Bunny"),
    desc: "A gentle giant of a rabbit has had enough of three bullying rodents. Revenge, it turns out, is best served with a smile." },
  { id: "elephants", title: "Clockwork Dream", year: 2006, rating: "PG", length: "11m", match: 88, genres: ["Surreal", "Sci-Fi"], img: T("dream"), video: V("Movie"),
    desc: "Two strange characters explore an endless mechanical world where nothing is quite what it seems." },
  { id: "blazes", title: "Ember Season", year: 2024, rating: "PG-13", length: "1h 48m", match: 91, genres: ["Drama", "Thriller"], img: T("blaze"), video: V("SintelClip"),
    desc: "When wildfires close in on a mountain town, a retired firefighter must decide what is worth saving." },
  { id: "escapes", title: "Far Shore", year: 2025, rating: "PG", length: "1h 32m", match: 95, genres: ["Adventure", "Travel"], img: T("shore"), video: V("Jelly"),
    desc: "Three friends quit everything and chase the horizon, one coastline at a time." },
  { id: "fun", title: "Weekend Riot", year: 2023, rating: "PG-13", length: "1h 41m", match: 86, genres: ["Comedy"], img: T("riot"), video: V("BunnyClip"),
    desc: "One lost phone, one wedding, and forty-eight hours that nobody will ever be allowed to forget." },
  { id: "joy", title: "Night Drive", year: 2025, rating: "R", length: "1h 55m", match: 93, genres: ["Thriller", "Crime"], img: T("neon"), video: V("Flower"),
    desc: "A getaway driver takes one last job through a neon city that never sleeps — and never forgets." },
  { id: "melt", title: "Meltdown", year: 2024, rating: "PG-13", length: "1h 37m", match: 84, genres: ["Comedy", "Drama"], img: T("dinner"), video: V("BunnyHD"),
    desc: "A family dinner spirals out of control when every secret is served at once." },
  { id: "dirt", title: "Off Road", year: 2022, rating: "PG", length: "48m", match: 81, genres: ["Documentary"], img: T("trail"), video: V("Jelly"),
    desc: "Racers, mud, and the quiet obsession that keeps them coming back to the trail." },
  { id: "bullrun", title: "Bullrun", year: 2023, rating: "TV-14", length: "3 Seasons", match: 89, genres: ["Reality", "Racing"], img: T("rally"), video: V("Flower"),
    desc: "Supercars, strangers, and a cross-country rally where the rules are written on the road." },
  { id: "grand", title: "The Grand", year: 2021, rating: "TV-PG", length: "2 Seasons", match: 80, genres: ["Docuseries"], img: T("grand"), video: V("Movie"),
    desc: "How far can a thousand dollars take you? Further than you'd ever believe." },
];

// Extra fictional titles (posters from picsum, trailer reuses sample clips)
const FICTION = [
  ["Hollow Tide", "Mystery", "tide"], ["Glass Orchard", "Drama", "orchard"], ["Saturn Motel", "Sci-Fi", "motel"],
  ["Paper Wolves", "Crime", "wolves"], ["Quiet Altitude", "Thriller", "altitude"], ["Velvet Static", "Music", "static"],
  ["The Last Lantern", "Fantasy", "lantern"], ["Northbound", "Adventure", "north"], ["Salt & Iron", "Historical", "iron"],
  ["Midnight Atlas", "Docuseries", "atlas"], ["Cinder Lane", "Romance", "cinder"], ["Echo Protocol", "Sci-Fi", "echo"],
].map(([title, genre, seed], i) => {
  const src = TITLES[i % TITLES.length];
  return {
    id: "f-" + seed, title, year: 2020 + (i % 6), rating: ["PG", "PG-13", "R", "TV-MA"][i % 4],
    length: i % 3 === 0 ? "1 Season" : `1h ${30 + i * 3}m`, match: 78 + ((i * 7) % 20), genres: [genre],
    img: P("nocturo-" + seed), video: src.video,
    desc: `An original NOCTURO story. ${title} follows strangers bound by one night that changes everything.`,
  };
});

const ALL = [...TITLES, ...FICTION];
const byId = Object.fromEntries(ALL.map((t) => [t.id, t]));
const pick = (...ids) => ids.map((id) => byId[id]);

const ROWS = [
  { name: "Trending Now", items: pick("joy", "sintel", "f-tide", "escapes", "tears", "f-motel", "blazes", "f-echo", "bunny") },
  { name: "Top 10 in Your Country Today", top10: true, items: pick("tears", "joy", "sintel", "escapes", "blazes", "bullrun", "f-wolves", "bunny", "melt", "f-lantern") },
  { name: "NOCTURO Originals", tall: true, items: FICTION },
  { name: "Award-Winning Animation", items: pick("sintel", "bunny", "elephants", "tears", "f-lantern", "f-orchard") },
  { name: "Adrenaline Rush", items: pick("bullrun", "dirt", "joy", "blazes", "f-altitude", "grand", "f-iron", "f-north") },
  { name: "Laugh Out Loud", items: pick("fun", "melt", "bunny", "f-static", "f-cinder", "escapes") },
  { name: "Real Stories", items: pick("grand", "dirt", "bullrun", "f-atlas", "escapes", "f-north") },
];

const HERO = byId["sintel"];
