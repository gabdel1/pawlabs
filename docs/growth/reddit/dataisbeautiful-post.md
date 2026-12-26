# Reddit post for r/dataisbeautiful

Picture: `dog-breed-ranks-1970-2025.png` in this folder, drawn by
`scripts/generate-rank-chart.ts`. Post it as an image, not as a link to the site.

## Check first

Reddit is closed to Claude, so none of this was read on the site. From memory, the
community asks for these; the sidebar has the current wording.

- [ ] `[OC]` in the title of a chart you made yourself.
- [ ] A comment naming the data source and the tool, soon after posting.
- [ ] A plain title that says what the chart shows.
- [ ] Any minimum account age or karma, and any limit on linking your own site or on AI help.

## Title

> Every dog breed in America's yearly top ten since 1970. Only four have been No. 1 [OC]

## First comment, straight after posting

> **Source:** 1970 to 2005 is Ghirlanda, Acerbi and Herzog's dataset of American Kennel Club registrations (https://doi.org/10.6084/m9.figshare.715895). 2006 to 2025 is from the AKC's own pages, some of them archived.
>
> **Tool:** a TypeScript script that draws an SVG. I had AI help with the code.
>
> **What it leaves out:** these are pedigree dogs newly registered with the AKC each year, so no mixed breeds and no dogs from other registries. All sizes of Poodle count as one breed. "Cocker Spaniel" is the American one.
>
> A few things that surprised me:
>
> - Only the Beagle, German Shepherd, Labrador and Poodle made the top ten in all 56 years.
> - Dalmatians went from 42,816 registrations in 1993 to 820 in 2006.
> - The Labrador was No. 1 for 31 years in a row, and the French Bulldog only entered the top ten in 2014.
>
> I run a small dog breed site, and the full table is there as a free CSV: https://pawlabs.org/guides/most-popular-dog-breeds-by-year?from=reddit

If the rules limit links to your own site, leave out the last paragraph.

## Answers to likely questions

**Why no numbers after 2006?**
> I couldn't find full counts after 2006, only the AKC's ranking. So the chart shows places, which run all the way through.

**Did 101 Dalmatians cause the Dalmatian spike?**
> Maybe not the 1996 film, since registrations had already peaked in 1993. A 2014 study did find that dog films were often followed by a rise in that breed: https://doi.org/10.1371/journal.pone.0106565

**What happened with the Shar-Pei?**
> 1992 was its first year in the figures, with 90,081 dogs. The next year it was 19,465. The first count probably includes dogs born in earlier years.

**Are popular breeds healthier or better behaved?**
> A 2013 study of these records typically found no link. The one exception went the wrong way: more popular breeds tended to have more inherited disorders. https://doi.org/10.1371/journal.pone.0074770

**Where are pit bulls and mixed breeds?**
> Not in here. It only covers dogs registered with the AKC, so it misses a lot of American dogs.

## Afterwards

Visits show up in the logs as `from=reddit`. Write the date, votes, comments and visits here.
