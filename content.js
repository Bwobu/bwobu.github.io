/* ------------------------------------------------------------------
   EVERYTHING ON THE SITE COMES FROM THIS FILE.
   Change the words between the quotes, save, done.

   To add a piece: put the file in the "media" folder, then copy an
   existing { ... } block below, paste it, and change the details.
   Every piece needs its own "id": lowercase, no spaces.
   ------------------------------------------------------------------ */

const SITE = {
  name: "Norbu",
  tagline: "I have fun making a variety of things. This is where I keep them.",
  picture: "media/norbu.jpg", // you, on the front page and the About page

  // The little facts in your profile box. Add, change or delete lines.
  // A line with nothing in the second quotes stays hidden.
  // Listening to, Reading and Watching are added by themselves, from "windows" below.
  facts: [
    ["Making", ""],
    ["Last updated", "January 1, 2027"],
  ],

  // The signs after your name on the About page. "label" shows when someone hovers.
  // Keep them plain black. Use a picture, or a single character:  { label: "Peace", text: "☮" }
  signs: [
    { label: "Taurus", picture: "media/taurus.svg", wanders: "bull" },
    { label: "Year of the Sheep", picture: "media/sheep.svg", wanders: "sheep" },
  ],

  // Longer text for the About page. Each "..." is one paragraph.
  about: [
    "I am Norbu and I have fun making a variety of things. This is where I keep them.",
  ],

  // Anyone can see this address, so use one you are happy to make public.
  email: "makingnorbu@yahoo.com",

  // Example: ["Instagram", "https://instagram.com/yourname"]
  links: [],

  // WHAT YOU'RE INTO RIGHT NOW: the three windows on the About page. They also go in the
  // profile box on the front page, so change them here and both change. A window can hold more than one entry:
  // copy the line and paste it below. To swap one, change:
  //   Listening to: title, by (the artist), and link: an Apple Music album or song (Share > Copy Link).
  //   Reading:      title, by (the author), and cover: a picture of the cover, in the media folder.
  //   Watching:     title, by (the year), and link: the official trailer on YouTube.
  //                 If YouTube won't let it play on other sites, add  embed: false  and a cover. The title links to it.
  // "line" is optional: other words for the front page. "whole: true" shows a tall cover uncropped.
  windows: [
    { title: "Listening to", items: [
      { title: "Wuthering Heights", by: "Charli xcx", link: "https://music.apple.com/us/album/wuthering-heights/1852566184" },
      { title: "Aquarium", by: "viko63 & penglord", link: "https://music.apple.com/us/album/aquarium/1857795796" },
      { title: "Cute & Anxiety", by: "Yves", link: "https://music.apple.com/us/album/cute-anxiety-ep/6822634780" },
    ] },
    { title: "Reading", items: [
      { title: "Wuthering Heights", by: "Emily Brontë", cover: "media/wuthering-heights.jpg", whole: true },
    ] },
    { title: "Watching", items: [
      { title: "Wuthering Heights", by: "2026", line: "Wuthering Heights (2026)", link: "https://www.youtube.com/watch?v=3fLCdIYShEQ" },
    ] },
  ],

  // Pages to hide for now. Take a name out of the list to bring the page back: hidden: [],
  hidden: ["events", "projects"],


  // The pieces on the front page, by id, in order. The first one is the big one. Nothing gets cropped.
  top8: ["imitation-sun", "untitled-7", "limbo", "heartbeats", "untitled-5", "untitled-2", "untitled-3", "untitled-6"],
};

/* VIDEOS
   Short clip: put an .mp4 in media and use  file: "media/clip.mp4"
   Long video: upload to YouTube or Vimeo and use  link: "https://youtu.be/..."
   "cover" is the still image people see first. "focus" (optional) says which part to keep
   when it is cropped: "0% 50%" is the left side, "100% 50%" the right.
   "note" is the one line in the video list (optional).
   "silent: true" hides the volume button, for clips with no sound. "text" is the description beside the
   player, one "..." per paragraph.
   "stills" are the pictures under the video on its own page. As many as you like,
   or leave it out for none.
   "Full video available upon request" is added to every video page for you. */
const VIDEOS = [
  { id: "imitation-sun", title: "Imitation Sun (2026)", file: "media/imitation-sun-stereo.mp4", cover: "media/imitation-sun.jpg", focus: "100% 50%",
    alt: "A blurred dark figure between two pale blue lights",
    stills: ["media/imitation-sun-still-2.jpg", "media/imitation-sun-flowers.jpg", "media/imitation-sun-eye.jpg"] },
  { id: "lic-hic", title: "LIC HIC (2026)", file: "media/lic-hic.mp4", cover: "media/lic-hic.jpg",
    alt: "A hooded figure standing under a willow at night, tinted green",
    stills: ["media/lic-hic-still-1.jpg", "media/lic-hic-still-2.jpg", "media/lic-hic-still-3.jpg"] },
  { id: "heartbeats", title: "Heartbeats (2025)", file: "media/heartbeats.mp4", cover: "media/heartbeats.jpg", focus: "10% 50%", silent: true,
    alt: "A woman seen from behind, looking out at the sea",
    stills: ["media/heartbeats-still-1.jpg", "media/heartbeats-still-2.jpg", "media/heartbeats-still-3.jpg"] },
];

/* AUDIO. Put an .mp3 in media. "cover" and "note" are optional. */
const AUDIO = []; // while this is empty, the page says "Coming soon"

/* PROJECTS
   "images" can hold as many pictures as you like.
   "link" is optional: ["Words to click", "https://..."] */
const PROJECTS = [
  { id: "rays", title: "Sunrise poster", note: "Print, three colors.", cover: "media/rays.jpg",
    text: ["A project page has room for a few paragraphs about what it is and how it was made.", "Pictures stack underneath, as many as you want."],
    images: ["media/rays.jpg", "media/check.jpg"], link: null },
  { id: "moon", title: "Night hills", note: "Four layers of paper.", cover: "media/moon.jpg",
    text: ["Use a project for anything with more than one part: a series, a zine, a build, a show."],
    images: ["media/moon.jpg", "media/sea.jpg"], link: null },
];

/* PHOTOS. They keep their own shape, so tall and wide both work.
   One photo:  { id: "gull", title: "Untitled (2023)", file: "media/gull.jpg", alt: "A gull over brick houses" }
   "alt" is optional: a few words read out to people who can't see the picture.
   An album:   { id: "trip", title: "The trip", photos: ["media/a.jpg", "media/b.jpg"] }
   Albums sit in with the single photos. The first photo is the cover, with a red note that counts them.
   Several shoots behind one cover, each with its own name in the viewer. "quiet" keeps it out of the random button:
               { id: "editorial", title: "Editorial", label: "Collection", quiet: true, shoots: [
                 { title: "Magazine (2025)", photos: ["media/a.jpg", "media/b.jpg"] },
                 { title: "Other magazine (2026)", photos: ["media/c.jpg"] },
               ] } */
const PHOTOS = [
  { id: "limbo", title: "Limbo", photos: ["media/limbo-1.jpg", "media/limbo-2.jpg", "media/limbo-3.jpg", "media/limbo-4.jpg", "media/limbo-5.jpg"] },
  { id: "untitled-10", title: "Untitled (2023)", file: "media/untitled-10.jpg", alt: "A person with long dark hair smoking in the grass, seen from a car" },
  { id: "untitled-11", title: "Untitled (2023)", file: "media/untitled-11.jpg", alt: "A person in a dark hoodie looking at the camera, green hills and clouds behind" },
  { id: "untitled-9", title: "Untitled (2026)", file: "media/untitled-9.jpg", alt: "A ring of blurred hands touching fingertips in the dark, in black and white" },
  { id: "untitled-1", title: "Slope (2023)", file: "media/untitled-1.jpg", alt: "People far off on a grassy hill under a pale sky" },
  { id: "untitled-2", title: "Untitled (Cliffs), 2024", file: "media/untitled-2.jpg", alt: "White cliffs above a pebble beach and breaking waves" },
  { id: "untitled-3", title: "Untitled (2023)", file: "media/untitled-3.jpg", alt: "A gull flying past brick houses, with an orange light leak" },
  { id: "untitled-4", title: "Untitled (2024)", file: "media/untitled-4.jpg", alt: "People sitting inside a wooden boat, lit from the windows" },
  { id: "untitled-5", title: "Tunnel Vision (2024)", file: "media/untitled-5.jpg", alt: "A long tunnel with curved walls and a lit ceiling" },
  { id: "untitled-6", title: "JEALOUS (2024)", file: "media/untitled-6.jpg", alt: "A sign reading JEALOUS on a rooftop, in black and white" },
  { id: "untitled-7", title: "Untitled (2023)", file: "media/untitled-7.jpg", alt: "A person in a blue hooded coat standing in a red phone box" },
  { id: "untitled-8", title: "Untitled (2024)", file: "media/untitled-8.jpg", alt: "Three people on a red bench in the woods as someone walks by" },
  { id: "editorial", title: "Editorial", label: "Collection", quiet: true, alt: "A person with a black bob lying on a striped blanket under a lamp, holding a cigarette", shoots: [
    { title: "Imitation Pulp Fiction, HC\u00a0SS (2025)", photos: ["media/editorial-1.jpg"] },
    { title: "Retro Futurism I, HC\u00a0SS (2025)", photos: ["media/editorial-2.jpg"] },
    { title: "Retro Futurism II, HC\u00a0SS (2025)", photos: ["media/editorial-3.jpg"] },
    { title: "Retro Futurism III, HC\u00a0SS (2025)", photos: ["media/editorial-4.jpg"] },
    { title: "Retro Futurism IV, HC\u00a0SS (2025)", photos: ["media/editorial-5.jpg"] },
    { title: "Retro Futurism V, HC\u00a0SS (2025)", photos: ["media/editorial-6.jpg"] },
    { title: "Make-up Blindness I, HC\u00a0SS (2024)", photos: ["media/editorial-7.jpg"] },
    { title: "21st Birthday I, HC\u00a0SS (2024)", photos: ["media/editorial-8.jpg"] },
    { title: "21st Birthday II, HC\u00a0SS (2024)", photos: ["media/editorial-9.jpg"] },
  ] },
];
for (const x of PHOTOS) if (x.shoots) x.photos = x.shoots.flatMap(s => s.photos); // leave this line as it is

/* EVENTS. Each one is a poster, in whatever shape it was made.
   "link" is optional: ["Tickets", "https://..."]. Order them however you like. */
const EVENTS = [
  { id: "event-one", title: "Event 1", date: "Date and time", place: "Place", poster: "media/poster-1.svg", link: null },
  { id: "event-two", title: "Event 2", date: "Date and time", place: "Place", poster: "media/poster-2.svg", link: null },
  { id: "event-three", title: "Event 3", date: "Date and time", place: "Place", poster: "media/poster-3.svg", link: null },
];

/* THE PIECE YOU'RE WRITING NOW. It's the first entry on Prose, marked as in progress.
   Change "title" if its name changes. "opening" is optional: its first line, shown under the title.
   When the piece is done, add it to WRITING below and change this to  const DRAFT = null;  
   \u00a0 is a space that keeps two words on the same line. */
const DRAFT = { title: "On Reading, a Book Review, and Having a Website: Part\u00a0One", opening: "", status: "In progress", note: "Out soon" };

/* WRITING: the pieces on the Prose page. Each "..." is one paragraph. Newest first. While the list is empty and DRAFT is null, the page says "Coming soon".
   Two sample pieces, kept to show the format:
  { id: "why-a-website", title: "Why have a website", date: "",
    text: ["This is a sample piece, here to show how writing looks on the page.",
           "Paragraphs are set wide enough to read comfortably and narrow enough that you don't lose your place. There's no feed, no like count and nothing to scroll past to get here.",
           "Swap this for something of yours. It can be a line or ten pages."] },
  { id: "short-one", title: "A short one", date: "",
    text: ["Short pieces work too. This one is two sentences."] },
   In the text, "## " starts a subheading, "> " a quote, and *stars* make italics. "end" is a closing note under a dotted line.
   "with" adds windows below it, like the ones on About. "real: true" never shows a picture larger than it is.
   "hold: true" keeps a piece off the Prose list, the random button and search engines. Its page still opens for anyone with the link. */
const WRITING = [
  { id: "on-reading-part-one", title: "On Reading, a Book Review, and Having a Website: Part\u00a0One", date: "", hold: true,
    text: ["The article goes here. Everything below is filler, to show how a long piece reads.",
           "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
           "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
           "## A subheading, if you want them",
           "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
           "> A quote from the book sits like this.",
           "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
           "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
           "## Another subheading",
           "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
           "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
           "The last paragraph goes here."],
    end: "This is part 1 of a three-part series. Parts 2 and 3 to follow.",
    with: [
      { title: "Auditory Accompaniment", items: [{ title: "Altars", by: "Charli xcx", link: "https://music.apple.com/us/song/altars/1852566443", spotify: "https://open.spotify.com/track/37Vbx4pkj4QdmE4fPfAdoD" }] },
      { title: "Visual Accompaniment", items: [{ cover: "media/on-reading.png", alt: "Pale flowers against deep purple", real: true }] },
    ] },
];

/* What the random button says after three pieces. The second part is the link to the front page. */
const ENOUGH = ["Ok, that's enough.", "Go back to the main site."];

/* INVIGORATE. The log on the hidden page, shown under the big picture, newest first.
   Leave out any part an entry doesn't have:
   { date: "January 2, 2027", title: "...", text: ["One paragraph.", "Another."], photos: ["media/a.jpg"] }, */
const INVIGORATE = [
];
