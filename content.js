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
    ["Last updated", "January 2, 2027"],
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

  // What "Recently added" on the front page lists, by itself, newest first: only Prose for now.
  // To add photos, videos and songs:  recent: ["writing", "photos", "videos", "audio"],
  recent: ["writing"],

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
const DRAFT = null;

/* WRITING: the pieces on the Prose page. Each "..." is one paragraph. Newest first. While the list is empty and DRAFT is null, the page says "Coming soon".
   Two sample pieces, kept to show the format:
  { id: "why-a-website", title: "Why have a website", date: "",
    text: ["This is a sample piece, here to show how writing looks on the page.",
           "Paragraphs are set wide enough to read comfortably and narrow enough that you don't lose your place. There's no feed, no like count and nothing to scroll past to get here.",
           "Swap this for something of yours. It can be a line or ten pages."] },
  { id: "short-one", title: "A short one", date: "",
    text: ["Short pieces work too. This one is two sentences."] },
   In the text, "## " starts a subheading, "> " a quote, *stars* make italics, and ^th^ sits small and raised. "end" is a closing note under a dotted line.
   "with" adds windows below it, like the ones on About. "real: true" never shows a picture larger than it is. The first picture there is also the one shown when the link is texted; "focus" (0 top, 1 bottom) says where to crop it.
   "hold: true" keeps a piece off the Prose list, the random button and search engines. Its page still opens for anyone with the link. */
const WRITING = [
  { id: "on-reading-part-one", title: "On Reading, a Book Review, and Having a Website: Part\u00a0One", date: "",
    text: ["On a brisk early winter afternoon in late November, I set forth on a promenade from my apartment down along the east edge of Central Park for a birthday brunch engagement (which unironically ran well into the evening). As I was trodding down the avenue, unbeknownst to me was a book market that lay a few hundred yards ahead. I like to say of myself that I am actively “in the market” when I require something. And for those curious, I am currently in the market for some fine denim pants. However, books are an exception to this rule, for which I am perpetually in the market.",
           "Having *always* been in the market for books — I have thus far amassed a fine collection via mindless purchases and borrowings (I currently have 3 books on loan, none of which I’ve dared open) — one might ask, ‘Has he read all those books?’ Well the answer would be a resounding no. However, will I still peruse books when I see some? Surely.",
           "Before I became fully aware of what I was doing, I found myself transported to the center of the road-side book mart, where one such book caught my eye: Emily Brontë’s *Wuthering Heights.* These words were not unfamiliar to me for they have been often echoed. Having listened to Charli xcx’s *Wuthering Heights* and watched Emerald Fennell’s *Wuthering Heights*, it dawned upon me that I’ve been exposed to only retellings of the source material — a copy of which now lay within my grip. I found myself at the register where I heard the familiar Apple Pay ping go off and resumed my promenade.",
           "A week later, returning from a cold morning run in the Park with J and A, we decide to pass an analogue afternoon. I promptly head home, break my fast with scrambled eggs and grapes, jump into the shower, pack my backpack with my very own copy of *Wuthering Heights,* and set yonder for 89^th^. We sip on tea, chat, and look at each other’s faces and slowly make our way to reading the proses we had all brought. It was December by now, and having been holed indoors for many a week, I itched to leave the comfort and the warmth of the sitting room and instead implore the company of the cold wind. Like God had willed it, I teleport onto the balcony with a few comfortable cushions C set up for me.",
           "Now it had really been a good year since I had picked up a book — longer if we were to strictly count classics. But *Wuthering Heights* had demanded it be read that afternoon. I impatiently flipped and skimmed through the first few pages and I hardly parsed what I had just read. It appeared I had forgotten the feeling of reading a book and the different mental faculties the activity asks for. My 23-year-old brain, having lived off coffee and reels, had forgotten what it meant to read more than a few hundred words in one sitting. I was skipping every other word, and I simply couldn’t grasp a single sense of what was transpiring in the book. And this was all before Joseph had even begun to speak. I had to loudly speak, as though he would, in his accent to have a chance to understand what Joseph was muttering.",
           "Yet, I continued reading, a few chapters pass and I find that I have gathered a high-level feeling of the book. Having deemed this lofty an achievement for the weekend, I decide to end my attempt at reading. I left the apartment feeling the same way I did about reading: it was either a chore or a challenge. Following this, J and I happened into a cozy Christmas festival with carollers, which proved a much-needed reprieve to my afternoon of trying to hallucinate off some ink pressed into dead trees.",
           "Back at home, the book went untouched for a few weeks, but its presence haunted me. I would see it on my work desk, beside my bedside table, and at times, on my bed. It was everywhere but in my hands. It lingered like a cough that could not be beat until one day, minutes before departing my apartment to catch a train going upstate, I quickly grab the copy and chuck it into my new travel backpack. Having nothing else to do on the train, I reluctantly excavated the book from my backpack, sighed a sigh, and flipped to where the book had been marked.",
           "Confusion found me again. I had forgotten much of the little information I’d gathered on my first read and I was already annoyed. Having quickly glanced over the past few pages, I started again. This second beginning was much like the first read. My eyes would skip a word or two, and I’d find myself re-reading sentences. But within that hour-long train ride, my mind had seemingly reformed long-dormant neural connections and I felt as though this fog of anguish that came with reading was lifted. I was keeping a good pace and found myself annoyed at having to disembark the train. I had stepped off the train a changed man.",
           "I picked the book up the next morning, and the next, and so forth. While my iPhone still maintained dominance over my attention span, in *Wuthering Heights* I had found a respite. It was the best of my days dedicating time daily to chip away at the book — I found myself completely immersed into the world portrayed in *Wuthering Heights*, which was only heightened by listening to both Willis’s score and Charli’s companion album. The psychochemical output of such a concoction of stimuli was pure bliss.",
           "Now mind you, I’ve been reading the book for a few weeks by then. And within these few weeks, I already felt the positive impacts of reading. I began speaking and texting in complete sentences and here I sit typing this in a word document, iterating the language, tone, as I go. I felt empowered and rediscovered a huge bounty of emotions and ideas, all catalyzed by picking up a book. This unlocking of the deep memory from the caves of my mind and brain was enough to convince me to consistently read. With only a few more days remaining in 2026, I decided I need to finish this book by the end of the year.",
           "While not glacial, I am, by no means, a fast reader. With 3 days remaining, I frequented my neighborhood *Le Pain Quotidien* to finish the book. A bowl of warm coffee provided me with enough energy I needed to make progress. On the final day of the year, I was still left with quite a few pages and I think to myself, ‘this should be easy work.’ I head to the *Le Pain Quotidien* and read for a couple of hours, which I still have not yet completed. I leave to run an important errand, and afterwards I whisper doubts of whether this book shall be fully read before midnight.",
           "Plagued with the impending, I once again grab the book at 11:00 PM. I rush to read, and suddenly, after a good few days of feeling ecstatic while reading, it started to feel like how it did when I first started the book — confused. I suspect this was the doing of the immovable deadline the calendar and I jointly imposed on myself. I was stuck on a page for close to 5 mins and it was clear to me that I had hit my quota of words read per day. Still, I gave no quarter and finally broke through the impassable wall of words onto the next page. I finished at 11:26 PM, gave myself a pat on the back, and *Altars* had just begun to play in the background.",
           "I ruminated on the ending sentence for several minutes.",
           "I read it out aloud to fully absorb its essence.",
           "I closed *Wuthering Heights* one last time, putting it to rest on the quiet table, much in the fashion Brontë closed hers."],
    end: "This is Part One of a three-part article series.\nParts Two and Three to follow in due order.",
    with: [
      { title: "Auditory Accompaniment", items: [{ title: "Altars", by: "Charli xcx", link: "https://music.apple.com/us/song/altars/1852566443", spotify: "https://open.spotify.com/track/37Vbx4pkj4QdmE4fPfAdoD" }] },
      { title: "Visual Accompaniment", items: [{ cover: "media/on-reading.jpg", alt: "Pale flowers against deep purple", real: true, focus: .6, title: "*Hippeastrum*", by: "December 28, 2026" }] },
    ] },
];

/* What the random button says after three pieces in a day. The second part is the link to the front page, left out when already there. */
const ENOUGH = ["Ok, that's enough.", "Go back to the main site."];

/* INVIGORATE. The log on the hidden page, shown under the big picture, newest first.
   Leave out any part an entry doesn't have:
   { date: "January 2, 2027", title: "...", text: ["One paragraph.", "Another."], photos: ["media/a.jpg"] }, */
const INVIGORATE = [
];
