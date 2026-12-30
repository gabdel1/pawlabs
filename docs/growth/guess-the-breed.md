# Guess the Breed

A daily game at `/games/guess-the-breed`, live since 27 December 2026. Five dogs are shown as shadows, with four names each, one hint and one fact. Everyone gets the same five on the same day.

## The test

By 26 January 2027:

- at least 50 finished rounds, and
- one player in ten shares a score or plays again.

`npx tsx scripts/growth-report.ts` prints both. If either is missed, we do not build the two other games we talked about ("Higher or lower" and "Safe or not?"). The numbers are our own guess at a fair test, not an industry figure.

Tags: `fb-game` is the link in the Facebook puzzle answers, `share-game` is a shared score, `home`, `tools-hub` and `breed` (every breed page) are the banners, `game` is a click from the game to the rest of the site.

**The single question (30 December 2026).** In six days only 8 of 259 visitors opened the game. Most people
from search see one breed or comparison page and leave, and the comparison pages did not mention the game. So
both now ask today's first shadow on the page itself (`src/components/ShadowQuestion.astro`), after the profile
or the verdict. The game then starts at dog two, and the round counts like any other. The report counts people
who answered. **Read it on 13 January:** if fewer than 1 in 20 visitors to those pages answered, go back
to the plain banner. The tag for comparison pages is `compare`.

## The dogs

40 dogs, so eight days pass before one comes back. All the pictures are our own side views, made with Higgsfield from the breed photos on our breed pages. The page says they are made with AI and are not photos of real dogs. The first version, live for a few hours, used real photos from a Swedish dog show; the owner asked for the generated set on the same day.

**The rule for choosing a dog:** you must be able to tell the breed from its black outline alone. On 27 December we took out 16 dogs that failed this (Rottweiler, Great Dane, Dalmatian, Rhodesian Ridgeback and other plain short-coated shapes, the sighthounds that look like the Whippet, and blobs such as the Havanese), and replaced a clipped Komondor with one in full cords.

To add one:

1. Pick a breed with a clear outline: ears, muzzle, tail, coat or legs that no common breed shares. The head should be in profile or show both ears.
2. Make a side view in Higgsfield with gpt_image_2_6 (edit mode, 1k, quality high, transparent background, about 1.25 credits). Use our own breed photo as the reference, and describe the breed standard in the prompt: proportions, head, ears, coat and trim, tail.
3. Check it against the breed standard: four legs, the right ears, the right tail. Redo it if anything is wrong.
4. Turn the picture solid black and look at it. If you can't name the breed, don't use it.
5. Save it as WebP in `public/games/dogs`, at most 900 by 680, with a random name that does not give the breed away. Use a new name whenever a picture changes, or browsers keep showing the old one.
6. Add it to `src/data/guess-the-breed.json`. The hint and the fact must come from our own profile of the breed. The three wrong answers must have a clearly different shape: never a near twin such as Norfolk for Norwich, or Maltese for Havanese.
7. Keep the total a multiple of five. Changing the list changes which dogs come up that day.

Leave a breed out until its video puzzle has been answered. The Bull Terrier can join after 1 January, the Leonberger after 3 January, the Saluki after 6 January, the Doberman after 9 January and the Toller after 10 January.
