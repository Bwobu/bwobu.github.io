# Personal art website

Plain files, no build step. Open `index.html` in a browser to see it.

## Change something
Everything you see comes from `content.js`: your name, bio, email, links, your Favorites and every piece.

## Add a piece
1. Put the image or clip in `media/`.
2. In `content.js`, copy an existing block in the right list, paste it, and change the id, title and file name.
3. To feature it on the front page, put its id in `top8`.

Keep photos around 2000 px wide and clips under 25 MB (GitHub's limit for uploads in the browser). Put longer videos on YouTube or Vimeo and use `link:` instead of `file:`.

## Publish on GitHub Pages
1. Create a **public** repository named `yourusername.github.io` and upload everything in this folder.
2. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://yourusername.github.io`.

Everything in a public repository can be seen by anyone, so don't upload drafts you want kept private.

## Photo albums

Give a photo `photos: ["media/a.jpg", "media/b.jpg"]` instead of `file:` and it becomes an album. The first one is the cover, and the rest show as layers behind it, in the same order.

## Before you upload a photo

Phone photos can hold the exact place they were taken, and everything here is public, including older versions. Remove the location first (on iPhone: Share, Options, turn off Location), or send the photo to Claude, who strips it and adds your copyright.
