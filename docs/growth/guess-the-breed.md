# Guess the Breed

A daily game at `/games/guess-the-breed`, live since 27 December 2026. Five dogs are shown as shadows, with four names each, one hint and one fact. Everyone gets the same five on the same day.

## The test

By 26 January 2027:

- at least 50 finished rounds, and
- one player in ten shares a score or plays again.

`npx tsx scripts/growth-report.ts` prints both. If either is missed, we do not build the two other games we talked about ("Higher or lower" and "Safe or not?"). The numbers are our own guess at a fair test, not an industry figure.

Tags: `fb-game` is the link in the Facebook puzzle answers, `share-game` is a shared score, `home`, `tools-hub` and `breed` (every breed page) are the banners, `game` is a click from the game to the rest of the site.

## The dogs

40 real dogs, so eight days pass before one comes back. Most are from one Swedish dog show, photographed side-on by the venue, Svenska Mässan, and shared on Wikimedia Commons under CC BY 2.0. That licence needs the credit and the note that we removed the background, so keep both.

To add one:

1. Use a real photo of the whole dog from the side, under CC0, CC BY or public domain. Check the licence on its page.
2. Remove the background, leads and hands. Save it as WebP in `public/games/dogs`, at most 900 by 680, with a name that does not give the breed away.
3. Add it to `src/data/guess-the-breed.json`. The hint and the fact must come from our own profile of the breed.
4. Keep the total a multiple of five. Changing the list changes which dogs come up that day.

Leave a breed out until its video puzzle has been answered. The Bull Terrier can join after 1 January, the Leonberger after 3 January, the Saluki after 6 January, the Doberman after 9 January and the Toller after 10 January.
