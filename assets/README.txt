WHAT GOES IN THIS FOLDER
════════════════════════

Everything you need to change lives in TWO places:

  1. script.js  — open it, and the CONFIG block at the very top is all yours.
  2. this folder — drop her photos in here.

Nothing else needs editing. Nothing here is required, either — the site ships
with hand-drawn stand-in artwork, so it already looks finished before you add
a single file.


────────────────────────────────────────────────────────────────────────────
THE PHOTOS
────────────────────────────────────────────────────────────────────────────

The memory wall holds 8 polaroids. For each one:

  • Save your picture into this folder.
  • In script.js, find the `memories:` list and replace the placeholder
    with the filename, keeping the `assets/` in front of it.

      { photo: '{{PHOTO_1}}', ... }   ->   { photo: 'assets/photo-1.jpg', ... }

  PLACEHOLDER      SUGGESTED FILENAME       WHERE IT SHOWS UP
  ─────────────    ──────────────────       ───────────────────────────────
  {{PHOTO_1}}      assets/photo-1.jpg       memory wall, polaroid 1
  {{PHOTO_2}}      assets/photo-2.jpg       memory wall, polaroid 2
  {{PHOTO_3}}      assets/photo-3.jpg       memory wall, polaroid 3
  {{PHOTO_4}}      assets/photo-4.jpg       memory wall, polaroid 4
  {{PHOTO_5}}      assets/photo-5.jpg       memory wall, polaroid 5
  {{PHOTO_6}}      assets/photo-6.jpg       memory wall, polaroid 6
  {{PHOTO_7}}      assets/photo-7.jpg       memory wall, polaroid 7
  {{PHOTO_8}}      assets/photo-8.jpg       memory wall, polaroid 8
  {{GIFT_PHOTO}}   assets/gift-photo.jpg    inside the third gift box

  Size:    portrait, roughly 900 x 1100 pixels. Bigger is fine — anything
           over ~1600px wide just makes the page slower to load, so shrink
           it if your phone gave you a 4000px monster.
           The gift photo is landscape, roughly 1200 x 900.
  Format:  .jpg for photographs, .png if it needs transparency.
  Framing: the polaroid crops to a square-ish window from the centre, so
           keep faces near the middle.
  Weight:  aim for under 400 KB each. Nine full-size camera photos will
           make her wait on mobile data.

  The .svg files already in this folder are the stand-ins. Leave them —
  they're the safety net if a filename is ever typed wrong.


────────────────────────────────────────────────────────────────────────────
THE MUSIC (optional)
────────────────────────────────────────────────────────────────────────────

  {{AMBIENT_TRACK}}   assets/ambient.mp3

  Something soft and loopable — piano, strings, anything without a hard
  ending. Two to four minutes is plenty; it repeats.
  Under 3 MB, or the first tap sits there loading.

  If you skip this entirely, don't worry: the site generates its own quiet
  hum instead, so the sound button always does something. Sound starts off
  and stays off until she chooses it.


────────────────────────────────────────────────────────────────────────────
THE WORDS — all of these live in script.js, not here
────────────────────────────────────────────────────────────────────────────

  {{HER_NAME}}            her name, as you'd actually say it
  {{FROM_NAME}}           your name, for the signature
  {{BIRTH_DATE}}          '2005-03-14' form — drives the "days alive" counter
  {{MEMORY_1..8}}         one caption under each polaroid
  {{THING_1..21}}         the twenty-one true things, one per year
  {{GIFT_MESSAGE}}        card inside gift box 1
  {{GIFT_PROMISE}}        card inside gift box 2
  {{GIFT_PHOTO_CAPTION}}  card inside gift box 3
  {{GIFT_JOKE}}           card inside gift box 4
  {{GIFT_BONUS}}          the card that unlocks once all four are open
  {{LETTER_BODY}}         the letter itself — Enter twice for a paragraph

  Any placeholder you leave alone shows up on the page as-is, so you can
  always see what you haven't filled in yet.


────────────────────────────────────────────────────────────────────────────
SENDING IT TO HER
────────────────────────────────────────────────────────────────────────────

  Keep index.html, style.css, script.js and this assets folder together in
  one folder. Drag that whole folder onto netlify.com/drop (free, no account
  needed) and you'll get a link you can send her.

  Open the link once yourself first, on your phone, to make sure the photos
  are the ones you meant.
