# Personal art website

Plain files. Open `index.html` in a browser to see it.

## Change something
Everything you see comes from `content.js`: your name, bio, email, links, your Favorites and every piece.

## Swap what you're listening to, reading or watching
In `content.js`, find `windows`. Each window shows on both the About page and the front page. A window can hold more than one: copy its line and paste it below.

- **Listening to:** change `title`, `by` and `link`. The link is an Apple Music album or song (Share > Copy Link), and it becomes a player.
- **Reading:** put a picture of the cover in `media/`, then change `title`, `by` and `cover`.
- **Watching:** change `title`, `by` and `link`. The link is the official trailer on YouTube, and it becomes a player. If YouTube says the video can't play on other sites, add `embed: false`, and the title links to the trailer instead.

`line` is optional: it's what the front page says instead of the title and `by`. Change or delete it when you swap.

## Add a piece
1. Put the image or clip in `media/`.
2. In `content.js`, copy an existing block in the right list, paste it, and change the id, title and file name.
3. To feature it on the front page, put its id in `top8` (the Favorites). The first one there is the big one.
4. Run `python3 tools/make-pages.py` (or ask Claude to). It makes the small copies that load fast, and gives the piece its own page, such as `lic-hic.html`, with a preview picture when you text the link. Skip it and the piece still shows, only slower and without a preview.

Keep photos around 2000 px wide and clips under 25 MB (GitHub's limit for uploads in the browser). Put longer videos on YouTube or Vimeo and use `link:` instead of `file:`.

## Publish on GitHub Pages
1. Create a **public** repository named `yourusername.github.io` and upload everything in this folder.
2. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://yourusername.github.io`.

Everything in a public repository can be seen by anyone, so don't upload drafts you want kept private.

## The piece you're writing now

`DRAFT` in `content.js` is the first entry on Prose, marked as in progress. Change its `title` when it has a name, and add an `opening` line if you want one shown. When the piece is done, add it to `WRITING` and change the draft to `const DRAFT = null;`.

An article in `WRITING` with `hold: true` has its page, but nothing on the site links to it and search engines are told to skip it. Take `hold` out when it's ready. In the text, `## ` starts a subheading, `> ` a quote, and `*stars*` make italics.

## Recently added

The front page lists the three newest articles by itself. `tools/make-pages.py` notes the date the first time it sees a new piece, so run it on the day you publish. To list photos, videos and songs too, change `recent` in `content.js`.

## Photo albums

Give a photo `photos: ["media/a.jpg", "media/b.jpg"]` instead of `file:` and it becomes an album. The first one is the cover, with a small red note such as 1/5 that counts the photos inside. Opening it shows them in the same order.

For several shoots behind one cover, use `shoots:` with a title and photos for each. There's an example at the top of PHOTOS in `content.js`.

## Before you upload a photo

Phone photos can hold the exact place they were taken, and everything here is public, including older versions. Remove the location first (on iPhone: Share, Options, turn off Location), or send the photo to Claude, who strips it and adds your copyright.
