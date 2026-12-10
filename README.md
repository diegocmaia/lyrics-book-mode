# Lyrics book mode

A bookmarklet that turns a [Genius](https://genius.com) or [LyricFind](https://lyrics.lyricfind.com) song page into a quiet, typeset reading view, like a page from a poetry book. You scroll it yourself, at your own pace.

**Install it:** open the [install page](https://diegocmaia.github.io/lyrics-book-mode/) and drag the *Book mode* button to your bookmarks bar. The page also has steps for Safari on iPhone and iPad.

## What it does

- Hides ads, menus and other clutter, leaving only the title, artist and lyrics.
- Sets the lyrics in large serif type (Cormorant and Newsreader), keeping the stanza breaks.
- On Genius, shows the section names (Verse 1, Chorus, Bridge…) in the left margin. Genius annotations are left out.
- Sets a stanza that repeats exactly in italics, the way poetry books mark a refrain. Without a section name, the margin says "again".
- Lets you mark up any line like a singer's studio sheet: ʼ breath, ↗ rise, ↘ fall, *soft*, *push*. You can tap words to stress them (bold and underlined), and write a margin note. Marks and notes are saved in your browser's local storage, per song.
- Has A− / A+ for text size, a day/night switch, and Esc or Close to return to the page.
- Prints a clean lyric sheet: black on white, verses never split across pages, and a wide right margin for pencil marks, like a singer's studio sheet. Marks and notes print in grey.

It only changes what's on your screen. The lyrics still come from the site you're on, and nothing is sent anywhere.

## How it works

When you tap the bookmark, the browser runs `book-mode.js` on the current page. The script:

1. Finds the lyrics, with one reader per site:
   - **Genius:** reads the `[data-lyrics-container]` blocks, drops the header and other excluded elements, and turns line breaks into lines. Lines like `[Chorus]` become margin labels.
   - **LyricFind:** finds the "Lyrics" heading and the block of lines beside it. Each line is its own element, and an empty one marks a stanza break.
2. Reads the song title from the page heading and the artist from the artist link.
3. Compares stanzas to find exact repeats.
4. Draws a full-screen layer over the page inside a shadow DOM, so the site's styles can't interfere. Closing removes the layer and leaves the original page untouched.

It's tuned to the current Genius and LyricFind song pages. If either site redesigns, its reader in step 1 may need updating.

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
