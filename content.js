/* ------------------------------------------------------------------
   EVERYTHING ON THE SITE COMES FROM THIS FILE.
   Change the words between the quotes, save, done.

   To add a piece: put the file in the "media" folder, then copy an
   existing { ... } block below, paste it, and change the details.
   Every piece needs its own "id": lowercase, no spaces.
   ------------------------------------------------------------------ */

const SITE = {
  name: "Norbu",
  tagline: "Videos, audio, photos and writing, all in one place.",
  picture: "media/norbu.jpg", // you, on the front page and the About page

  // The little facts in your profile box. Add, change or delete lines.
  // A line with nothing in the second quotes stays hidden.
  // Listening to, Reading and Watching are added by themselves, from "windows" below.
  facts: [
    ["Making", ""],
    ["Last updated", "December 31, 2026"],
  ],

  // The signs after your name on the About page. "label" shows when someone hovers.
  // Keep them plain black. Use a picture, or a single character:  { label: "Peace", text: "☮" }
  signs: [
    { label: "Taurus", picture: "media/taurus.svg" },
    { label: "Year of the Sheep", picture: "media/sheep.svg" },
  ],

  // Longer text for the About page. Each "..." is one paragraph.
  about: [
    "This is where your bio goes. Two or three sentences is plenty: who you are, what you make, and what you want people to write to you about.",
    "A second paragraph is optional. Delete this line if one is enough.",
  ],

  // Anyone can see this address, so use one you are happy to make public.
  email: "makingnorbu@yahoo.com",

  // Example: ["Instagram", "https://instagram.com/yourname"]
  links: [],

  // The windows on the About page. The first line in each is shown big, with its picture,
  // and also goes in the profile box on the front page. Change it here and both change.
  // "line" is optional: other words for the front page.
  // "by" is the artist, author or director. "cover" and "link" are optional.
  // For music, use  player:  with the album or song link from Apple Music (Share > Copy Link)
  // instead of a cover.  whole: true  shows a tall picture without cropping it.
  // To put a picture in: cover: "media/album.jpg"    To link: link: "https://..."
  windows: [
    { title: "Listening to", items: [
      { title: "Wuthering Heights", by: "Charli xcx", player: "https://music.apple.com/us/album/wuthering-heights/1852566184" },
    ] },
    { title: "Reading", items: [
      { title: "Wuthering Heights", by: "Emily Brontë", cover: "media/wuthering-heights-1847.jpg", whole: true },
    ] },
    { title: "Watching", items: [
      { title: "Harry Potter", by: "The whole series", line: "Harry Potter, the whole series", cover: "media/watching.svg" },
    ] },
  ],

  // Pages to hide for now. Take a name out of the list to bring the page back: hidden: [],
  hidden: ["events", "projects"],

  // Shows the small "sample pieces" note. Change to false once the work is yours.
  samples: true,

  // The eight pieces on the front page, by id, in order.
  top8: ["limbo", "untitled-2", "untitled-3", "untitled-5", "untitled-7", "untitled-6", "untitled-8", "untitled-4"],
};

/* VIDEOS
   Short clip: put an .mp4 in media and use  file: "media/clip.mp4"
   Long video: upload to YouTube or Vimeo and use  link: "https://youtu.be/..."
   "cover" is the still image people see first.
   "note" is the one line in the video list. "text" is the description beside the
   player, one "..." per paragraph.
   "stills" are the pictures under the video on its own page. As many as you like,
   or leave it out for none.
   "Full video available upon request" is added to every video page for you. */
const VIDEOS = [
  { id: "sea-clip", title: "Low sun", note: "A four second loop.", file: "media/sea-clip.mp4", cover: "media/sea.jpg",
    text: ["This is where the description goes. Say what the video is, where you shot it, or why you made it.", "Add a second paragraph for credits, the camera or the song, or leave it out."],
    stills: ["media/sea-still-1.jpg", "media/sea-still-2.jpg", "media/sea-still-3.jpg"] },
  { id: "check-clip", title: "Checkers", note: "Red and white, moving.", file: "media/check-clip.mp4", cover: "media/check.jpg",
    text: ["A sample description. One short paragraph looks fine here too."],
    stills: ["media/check-still-1.jpg", "media/check-still-2.jpg", "media/check-still-3.jpg"] },
  { id: "lights-clip", title: "Out of focus", note: "Traffic, more or less.", file: "media/lights-clip.mp4", cover: "media/lights.jpg",
    text: ["A sample description. One short paragraph looks fine here too."],
    stills: ["media/lights-still-1.jpg", "media/lights-still-2.jpg", "media/lights-still-3.jpg"] },
];

/* AUDIO. Put an .mp3 in media. "cover" and "note" are optional. */
const AUDIO = [
  { id: "track-1", title: "Sample track 1", note: "Slow chords.", file: "media/track-1.mp3", cover: "media/lights.jpg" },
  { id: "track-2", title: "Sample track 2", note: "Something plucked.", file: "media/track-2.mp3", cover: "media/moon.jpg" },
  { id: "track-3", title: "Sample track 3", note: "A bit faster.", file: "media/track-3.mp3", cover: "media/check.jpg" },
];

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
   Albums sit in with the single photos and look like a block of prints.
   The first photo is the cover, and the rest show as layers behind it, in this order. */
const PHOTOS = [
  { id: "limbo", title: "Limbo", photos: ["media/limbo-1.jpg", "media/limbo-2.jpg", "media/limbo-3.jpg", "media/limbo-4.jpg", "media/limbo-5.jpg"] },
  { id: "untitled-1", title: "Untitled (2023)", file: "media/untitled-1.jpg", alt: "People far off on a grassy hill under a pale sky" },
  { id: "untitled-2", title: "Untitled (2024)", file: "media/untitled-2.jpg", alt: "White cliffs above a pebble beach and breaking waves" },
  { id: "untitled-3", title: "Untitled (2023)", file: "media/untitled-3.jpg", alt: "A gull flying past brick houses, with an orange light leak" },
  { id: "untitled-4", title: "Untitled (2024)", file: "media/untitled-4.jpg", alt: "People sitting inside a wooden boat, lit from the windows" },
  { id: "untitled-5", title: "Untitled (2024)", file: "media/untitled-5.jpg", alt: "A long tunnel with curved walls and a lit ceiling" },
  { id: "untitled-6", title: "Untitled (2024)", file: "media/untitled-6.jpg", alt: "A sign reading JEALOUS on a rooftop, in black and white" },
  { id: "untitled-7", title: "Untitled (2023)", file: "media/untitled-7.jpg", alt: "A person in a blue hooded coat standing in a red phone box" },
  { id: "untitled-8", title: "Untitled (2024)", file: "media/untitled-8.jpg", alt: "Three people on a red bench in the woods as someone walks by" },
];

/* EVENTS. Each one is a poster, in whatever shape it was made.
   "link" is optional: ["Tickets", "https://..."]. Order them however you like. */
const EVENTS = [
  { id: "event-one", title: "Event 1", date: "Date and time", place: "Place", poster: "media/poster-1.svg", link: null },
  { id: "event-two", title: "Event 2", date: "Date and time", place: "Place", poster: "media/poster-2.svg", link: null },
  { id: "event-three", title: "Event 3", date: "Date and time", place: "Place", poster: "media/poster-3.svg", link: null },
];

/* WRITING. Each "..." is one paragraph. Newest first. */
const WRITING = [
  { id: "why-a-website", title: "Why have a website", date: "",
    text: ["This is a sample piece, here to show how writing looks on the page.",
           "Paragraphs are set wide enough to read comfortably and narrow enough that you don't lose your place. There's no feed, no like count and nothing to scroll past to get here.",
           "Swap this for something of yours. It can be a line or ten pages."] },
  { id: "short-one", title: "A short one", date: "",
    text: ["Short pieces work too. This one is two sentences."] },
];

/* INVIGORATE. The log on the hidden page, shown under the big picture, newest first.
   Leave out any part an entry doesn't have:
   { date: "January 2, 2027", title: "...", text: ["One paragraph.", "Another."], photos: ["media/a.jpg"] }, */
const INVIGORATE = [
];
