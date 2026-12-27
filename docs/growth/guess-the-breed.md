# Guess the Breed

A daily game at `/games/guess-the-breed`, live since 27 December 2026. Five dogs are shown as shadows, with four names each, one hint and one fact. Everyone gets the same five on the same day.

## The test

By 26 January 2027:

- at least 50 finished rounds, and
- one player in ten shares a score or plays again.

`npx tsx scripts/growth-report.ts` prints both. If either is missed, we do not build the two other games we talked about ("Higher or lower" and "Safe or not?"). The numbers are our own guess at a fair test, not an industry figure.

Tags: `fb-game` is the link in the Facebook puzzle answers, `share-game` is a shared score, `home`, `tools-hub` and `breed` (every breed page) are the banners, `game` is a click from the game to the rest of the site.

## The dogs

40 dogs, so eight days pass before one comes back. 25 are real dogs, most of them from one Swedish dog show, photographed side-on by the venue, Svenska Mässan, and shared on Wikimedia Commons under CC BY 2.0. That licence needs the credit and the note that we retouched the photos, so keep both. The other 15 are our own AI-made pictures, marked `"ai": true`. The page says how many there are and names them.

**The rule for choosing a dog:** you must be able to tell the breed from its black outline alone. On 27 December we took out 16 dogs that failed this (Rottweiler, Great Dane, Dalmatian, Rhodesian Ridgeback and other plain short-coated shapes, the sighthounds that look like the Whippet, and blobs such as the Havanese), and replaced a clipped Komondor with one in full cords.

To add one:

1. Pick a breed with a clear outline: ears, muzzle, tail, coat or legs that no common breed shares. The head should be in profile or show both ears.
2. Use a real photo of the whole dog from the side, under CC0, CC BY or public domain, and check the licence on its page. If there is none, make a side view from our own breed photo and mark it `"photo": {"by": "PawLabs", "ai": true}`.
3. Clean a real photo with an AI image editor (we used gpt_image_2_6 in Higgsfield, edit mode, transparent background, about 1.25 credits a dog). Ask for the same dog, pose and markings, with the background, lead and collar removed. Put the result next to the original and redo it if the dog has changed.
4. Turn the picture solid black and look at it. If you can't name the breed, don't use it.
5. Save it as WebP in `public/games/dogs`, at most 900 by 680, with a random name that does not give the breed away. Use a new name whenever a picture changes, or browsers keep showing the old one.
6. Add it to `src/data/guess-the-breed.json`. The hint and the fact must come from our own profile of the breed. The three wrong answers must have a clearly different shape: never a near twin such as Norfolk for Norwich, or Maltese for Havanese.
7. Keep the total a multiple of five. Changing the list changes which dogs come up that day.

Leave a breed out until its video puzzle has been answered. The Bull Terrier can join after 1 January, the Leonberger after 3 January, the Saluki after 6 January, the Doberman after 9 January and the Toller after 10 January.
