# Lyrics book mode

A bookmarklet that turns a [LyricFind](https://lyrics.lyricfind.com) song page into a quiet, typeset reading view, like a page from a poetry book. You scroll it yourself, at your own pace.

**Install it:** open the [install page](https://diegocmaia.github.io/lyrics-book-mode/) and drag the *Book mode* button to your bookmarks bar. The page also has steps for Safari on iPhone and iPad.

## What it does

- Hides ads, menus and other clutter, leaving only the title, artist and lyrics.
- Sets the lyrics in large serif type (Cormorant and Newsreader), keeping the stanza breaks.
- Sets a stanza that repeats exactly in italics, with "again" in the margin, the way poetry books mark a refrain.
- Lets you tap any line to write a margin note. Notes are saved in your browser's local storage, per song.
- Has A− / A+ for text size, a day/night switch, and Esc or Close to return to the page.
- Prints a clean lyric sheet: black on white, verses never split across pages, and a wide right margin for pencil marks, like a singer's studio sheet. Margin notes print beneath their lines.

It only changes what's on your screen. The lyrics still come from LyricFind, and nothing is sent anywhere.

## How it works

When you tap the bookmark, the browser runs `book-mode.js` on the current page. The script:

1. Finds the "Lyrics" heading and the block of lines beside it. LyricFind puts each line in its own element and uses an empty one between verses, so those become stanza breaks.
2. Reads the song title from the page heading and the artist from the artist link.
3. Compares stanzas to find exact repeats.
4. Draws a full-screen layer over the page inside a shadow DOM, so the site's styles can't interfere. Closing removes the layer and leaves the original page untouched.

It's tuned to LyricFind's current song pages. If LyricFind redesigns them, step 1 may need updating.

## Files

| File | What it is |
| --- | --- |
| `book-mode.js` | The bookmarklet source |
| `template.html` | The install page, with a `__BM__` placeholder for the bookmarklet link |
| `build.js` | Builds `index.html` from the two files above |
| `index.html` | The built install page, served by GitHub Pages |

## Changing it

Edit `book-mode.js` (colours, fonts and sizes are in its `<style>` block), then rebuild the install page:

```bash
node build.js
```

A bookmarklet is a copy of the code, so after a change, install the new button again and delete the old bookmark.
