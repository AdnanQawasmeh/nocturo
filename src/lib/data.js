// Sample catalogue. Videos are open-licence clips (Blender Foundation open films via W3C,
// Blender and test-videos.co.uk; MDN CC0). Stills are picsum.photos placeholders.
const VID = {
  sintel: "https://download.blender.org/durian/trailer/sintel_trailer-720p.mp4",
  sintelW3: "https://media.w3.org/2010/05/sintel/trailer.mp4",
  bunny: "https://media.w3.org/2010/05/bunny/trailer.mp4",
  bunnyClip: "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4",
  sintelClip: "https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_1MB.mp4",
  jelly: "https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_1MB.mp4",
  flower: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  movie: "https://media.w3.org/2010/05/video/movie_300.mp4",
  bunnyHD: "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.480p.vp9.webm",
};

export const still = (t, w = 640, h = 360) =>
  t.poster ?? `https://picsum.photos/seed/nocturo-${t.seed}/${w}/${h}`;
export const portrait = (t) => `https://picsum.photos/seed/nocturo-${t.seed}/400/600`;

const raw = [
  ["sintel", "Sintel", 2010, "PG-13", "15 min", 97, ["Fantasy", "Adventure"], "sintel",
    "A young woman crosses frozen country looking for the baby dragon she once raised. The search costs more than she expected.",
    { poster: "https://media.w3.org/2010/05/sintel/poster.png", original: false, director: "Colin Levy", cast: ["Halina Reijn", "Thom Hoffman"] }],
  ["iron-requiem", "Iron Requiem", 2025, "PG-13", "1 h 52 min", 94, ["Sci-Fi", "Action"], "sintelW3",
    "In a flooded future Amsterdam, a band of rebels relives one painful memory to stop the machines they built."],
  ["big-buck-bunny", "Big Buck Bunny", 2008, "G", "10 min", 92, ["Comedy", "Family", "Animation"], "bunny",
    "A gentle giant of a rabbit has had enough of three bullying rodents. His revenge is elaborate and very polite.",
    { poster: "https://media.w3.org/2010/05/bunny/poster.png", original: false, director: "Sacha Goedegebure", cast: ["Animated"] }],
  ["clockwork-dream", "Clockwork Dream", 2024, "PG", "1 h 21 min", 88, ["Surreal", "Sci-Fi"], "movie",
    "Two strangers wake inside a machine the size of a city and try to agree on which way is out."],
  ["ember-season", "Ember Season", 2024, "PG-13", "1 h 48 min", 91, ["Drama", "Thriller"], "sintelClip",
    "Wildfires close in on a mountain town, and a retired firefighter has one night to decide what is worth saving."],
  ["far-shore", "Far Shore", 2025, "PG", "1 h 32 min", 95, ["Adventure", "Documentary"], "jelly",
    "Three friends quit their jobs and follow the coastline north until the road runs out."],
  ["weekend-riot", "Weekend Riot", 2023, "PG-13", "1 h 41 min", 86, ["Comedy"], "bunnyClip",
    "One lost phone, one wedding, and forty-eight hours nobody in the family is allowed to mention again."],
  ["night-drive", "Night Drive", 2025, "R", "1 h 55 min", 93, ["Thriller", "Crime"], "flower",
    "A getaway driver takes one last job across a city that never turns its lights off."],
  ["meltdown", "Meltdown", 2024, "PG-13", "1 h 37 min", 84, ["Comedy", "Drama"], "bunnyHD",
    "A family dinner goes wrong when every secret arrives at the table at once."],
  ["off-road", "Off Road", 2022, "PG", "48 min", 81, ["Documentary"], "jelly",
    "Racers, mud, and the quiet obsession that brings them back to the trail every winter."],
  ["bullrun", "Bullrun", 2023, "TV-14", "3 seasons", 89, ["Reality", "Action"], "flower",
    "Strangers in borrowed supercars race coast to coast. The rules are written on the road."],
  ["the-grand", "The Grand", 2021, "TV-PG", "2 seasons", 80, ["Documentary"], "movie",
    "How far can a thousand dollars take you? Each episode, a different stranger finds out."],
  ["hollow-tide", "Hollow Tide", 2025, "TV-MA", "1 season", 96, ["Mystery", "Drama"], "sintelW3",
    "Every spring tide, the sea in a small fishing town returns something it took decades ago."],
  ["glass-orchard", "Glass Orchard", 2024, "PG-13", "1 h 46 min", 87, ["Drama", "Romance"], "jelly",
    "Two rival glassmakers share a greenhouse for one long summer and agree on nothing else."],
  ["saturn-motel", "Saturn Motel", 2025, "R", "1 h 39 min", 90, ["Sci-Fi", "Mystery"], "movie",
    "Room 9 at a desert motel opens onto a different year every night. The manager would like it to stop."],
  ["paper-wolves", "Paper Wolves", 2023, "TV-MA", "2 seasons", 92, ["Crime", "Thriller"], "flower",
    "A forger, a journalist and a missing ledger that half the city would pay to burn."],
  ["quiet-altitude", "Quiet Altitude", 2024, "PG-13", "1 h 58 min", 85, ["Thriller", "Action"], "sintelClip",
    "A night flight loses contact with the ground, and the only person who knows why is asleep in 14C."],
  ["velvet-static", "Velvet Static", 2022, "TV-14", "1 season", 83, ["Music", "Drama"], "bunnyHD",
    "A pirate radio station broadcasts from a rooftop until the night the signal answers back."],
  ["last-lantern", "The Last Lantern", 2025, "PG", "1 h 44 min", 94, ["Fantasy", "Family", "Animation"], "bunny",
    "A lamplighter's apprentice has one night to relight every lantern before the dark notices."],
  ["northbound", "Northbound", 2021, "PG", "1 h 36 min", 82, ["Adventure"], "jelly",
    "A father and daughter drive the length of the country in a car that should not still run."],
  ["salt-and-iron", "Salt and Iron", 2023, "R", "2 h 11 min", 88, ["Historical", "Drama"], "sintel",
    "A shipyard in 1911, a strike nobody wants, and a hull that has to launch by spring."],
  ["midnight-atlas", "Midnight Atlas", 2025, "TV-PG", "1 season", 91, ["Documentary"], "flower",
    "The people who keep cities running between midnight and dawn, in twelve cities and twelve nights."],
  ["cinder-lane", "Cinder Lane", 2024, "PG-13", "1 h 42 min", 86, ["Romance", "Comedy"], "bunnyClip",
    "Two neighbours share one wall, one wifi password and an escalating feud about music."],
  ["echo-protocol", "Echo Protocol", 2025, "TV-MA", "1 season", 93, ["Sci-Fi", "Thriller"], "sintelW3",
    "An AI built to predict crime starts predicting the people who built it."],
];

const DIRECTORS = ["Mara Ilves", "Tomas Reyna", "Hana Okafor", "Idris Vale", "Lucía Brandt", "Jun Sato"];
const CAST = ["Noor Haddad", "Elias Marsh", "Sofia Lind", "Kai Morrow", "Amara Diallo", "Leo Varga", "Yara Nassar", "Oskar Bell"];

export const TITLES = raw.map(([id, title, year, rating, length, match, genres, vid, desc, extra = {}], i) => ({
  id, title, year, rating, length, match, genres, desc,
  video: VID[vid],
  letterbox: vid === "sintel" || vid === "sintelW3", // source has baked-in black bars
  seed: id,
  original: true,
  director: DIRECTORS[i % DIRECTORS.length],
  cast: [CAST[i % 8], CAST[(i + 3) % 8], CAST[(i + 5) % 8]],
  ...extra,
}));

export const byId = Object.fromEntries(TITLES.map((t) => [t.id, t]));
const pick = (...ids) => ids.map((id) => byId[id]);

export const GENRES = [...new Set(TITLES.flatMap((t) => t.genres))].sort();

// The hero "lineup": tonight's programme, like a cinema's late schedule.
export const TONIGHT = [
  { time: "8:00 pm", title: byId["sintel"] },
  { time: "9:30 pm", title: byId["night-drive"] },
  { time: "11:15 pm", title: byId["hollow-tide"] },
  { time: "12:40 am", title: byId["saturn-motel"] },
  { time: "2:10 am", title: byId["far-shore"] },
];

export const ROWS = [
  { name: "Popular this week", items: pick("night-drive", "iron-requiem", "hollow-tide", "far-shore", "ember-season", "saturn-motel", "paper-wolves", "echo-protocol") },
  { name: "Top 10 today", top10: true, items: pick("hollow-tide", "night-drive", "sintel", "far-shore", "echo-protocol", "bullrun", "paper-wolves", "last-lantern", "iron-requiem", "meltdown") },
  { name: "Made by NOCTURO", portrait: true, items: TITLES.filter((t) => t.original).slice(8) },
  { name: "Animated", items: pick("sintel", "big-buck-bunny", "last-lantern", "clockwork-dream") },
  { name: "Keep you up past midnight", items: pick("quiet-altitude", "paper-wolves", "night-drive", "echo-protocol", "saturn-motel", "hollow-tide") },
  { name: "Something lighter", items: pick("weekend-riot", "meltdown", "cinder-lane", "big-buck-bunny", "glass-orchard") },
  { name: "True stories", items: pick("midnight-atlas", "the-grand", "off-road", "far-shore", "bullrun") },
];

export const similarTo = (t, n = 6) =>
  TITLES.filter((x) => x.id !== t.id)
    .map((x) => ({ x, s: x.genres.filter((g) => t.genres.includes(g)).length }))
    .sort((a, b) => b.s - a.s || b.x.match - a.x.match)
    .slice(0, n)
    .map((o) => o.x);
