# Submitting the city dogs page

The page is https://pawlabs.org/guides/zurich-and-new-york-dogs. Offer it once
to each city's project gallery, by 31 January 2027: New York aims to review
projects in February, May, August and November.

**Status:** New York's form was submitted on 26 December 2026, with PawLabs as the contact name
and contact@pawlabs.org as the email. The decision comes by email. Keep the page online while
they review it. Zurich's email has not been sent.

## New York: https://www.nyc.gov/opendata/get-started/gallery/submit-a-project

The page leads to an Airtable form, read on 26 December 2026. These are its fields in order.

**Name, email, over 18:** yours. They are for contact and are not the published name.

**Project name:** Which Dogs Live in Zurich and New York?

**Project link:** https://pawlabs.org/guides/zurich-and-new-york-dogs

**Project summary** (20 to 30 words, no links)

> Which dogs live in New York, and how do they compare with Zurich's? This page counts 24 breeds from both cities' open dog registers, with numbers and code to download.

**Introduction** (100 to 150 words)

> New York and Zurich both publish their dog registers, so we put them side by side. The page compares 24 breeds and poodle crosses by their share of each city's dogs, and shows how they changed in Zurich between 2014 and 2025.
>
> Some breeds are equally at home in both. Poodles lead the breeds we compared in each city once their sizes are added together, at about 4.5% of dogs. Others are not: the Shih Tzu is 4.1% of New York's dogs and 0.9% of Zurich's, while the Lagotto Romagnolo, a curly Italian truffle dog, is 1.4% in Zurich and 0.09% in New York.
>
> The goal is to let anyone see which dogs a city really has, and to be open about how the counting was done and what the registers cannot tell you.

**How I built this** (200 to 250 words)

> A Python script downloads both datasets and counts the breeds. It uses only the standard library, so anyone can run it: https://pawlabs.org/data/count-city-dogs.py
>
> Most of the work was making the two registers comparable. The NYC Dog Licensing Dataset lists licences, not dogs, so a renewal appears twice. We counted records with the same name, birth year, breed and ZIP code once, which took the 2026 records from 96,459 to 89,041.
>
> Zurich had a different problem. It changed systems in 2025 and renamed many breeds, so some seemed to vanish. We added the old and new names together. Its 2014 file also lists 88 Pudelpointers, a large gun dog, but marks 87 of them as small. We counted those as poodles or poodle crosses.
>
> A dog counts for a breed only if no second breed is recorded. The breed is whatever the register says, not a DNA result, and unlicensed dogs are missing. The page lists these limits.
>
> We used an AI assistant, Claude, to write the script and draft the text. As a check, a second count was written separately for a sample of Zurich breeds and matched.
>
> The charts are plain HTML and SVG, so they load quickly and work on a phone. Next, we plan to rerun the count when either city updates its register.

**Datasets used**

> NYC Dog Licensing Dataset: https://data.cityofnewyork.us/d/nu7n-tubp
> Hundebestände der Stadt Zürich, seit 2014: https://data.stadt-zuerich.ch/dataset/sid_stapo_hundebestand_od1001

**Tools used:** Python (standard library), Claude (AI assistant), Astro, HTML and SVG

**Shared at Open Data Week before:** leave empty

**Did you use AI:** Yes

**How did you use AI?** (this question appears after answering Yes)

> Claude, an AI assistant, wrote the counting script, proposed the counting rules, drafted the findings and the text, and drew the chart. The figures come from running the script on the two registers, not from the AI itself, and anyone can rerun it. The owner of PawLabs reviews the pages it publishes.

**Tags, method:** Python, Visualization, AI. **Tags, topic:** Health, the city's own category for the
data set. **Other tags:** Dogs, Pets

**Author or organization:** PawLabs. **Website:** https://pawlabs.org

**Short bio:** PawLabs is an independent website about dog breeds, with free guides, comparisons and calculators.

**Featured image:** `city-dogs-chart.png` in this folder, drawn by `scripts/generate-city-dogs-chart.ts`

**Alt text**

> Bar chart comparing ten dog breeds as a share of registered dogs in Zurich and New York. Poodles lead in both, at 4.4% and 4.6%. Shih Tzus are 0.9% in Zurich and 4.1% in New York.

### Before you press Submit

- Submitting means agreeing to the gallery's rules. The city may use and change what you send, for
  good and without paying. You confirm the work is original and described truthfully, and you agree
  to cover the city's costs if your entry causes a claim. New York law applies.
- You are expected to keep the page online.
- Their rubric asks whether you interpreted or changed any AI output. Do the spot-check below, and
  put anything you would say differently into your own words.

### Spot-check, about ten minutes

Each link asks the city's own service for one number. Zurich's answer is the
number after `"total"`; New York's is the number after `"count"`.

| What | Should say | Check |
|---|---|---|
| Dogs in Zurich, end of 2025 | 10,091 | [open](https://data.stadt-zuerich.ch/api/3/action/datastore_search?resource_id=c51195fd-e3a6-4673-b7d9-b8d22b5fe3bc&limit=0&filters=%7B%22StichtagDatJahr%22%3A%222025%22%7D) |
| Cairn Terriers in Zurich, 2014 | 52 | [open](https://data.stadt-zuerich.ch/api/3/action/datastore_search?resource_id=c51195fd-e3a6-4673-b7d9-b8d22b5fe3bc&limit=0&filters=%7B%22StichtagDatJahr%22%3A%222014%22%2C%22Rasse1Text%22%3A%22Cairn+Terrier%22%2C%22Rassetyp2Cd%22%3A%22UN%22%7D) |
| Cairn Terriers in Zurich, 2025 | 17 | [open](https://data.stadt-zuerich.ch/api/3/action/datastore_search?resource_id=c51195fd-e3a6-4673-b7d9-b8d22b5fe3bc&limit=0&filters=%7B%22StichtagDatJahr%22%3A%222025%22%2C%22Rasse1Text%22%3A%22Cairn+Terrier%22%2C%22Rassetyp2Cd%22%3A%22UN%22%7D) |
| Westies in Zurich, 2025 | 52 | [open](https://data.stadt-zuerich.ch/api/3/action/datastore_search?resource_id=c51195fd-e3a6-4673-b7d9-b8d22b5fe3bc&limit=0&filters=%7B%22StichtagDatJahr%22%3A%222025%22%2C%22Rasse1Text%22%3A%22West+Highland+White+Terrier%22%2C%22Rassetyp2Cd%22%3A%22UN%22%7D) |
| Lagotti in Zurich, 2025 (new name) | 144 | [open](https://data.stadt-zuerich.ch/api/3/action/datastore_search?resource_id=c51195fd-e3a6-4673-b7d9-b8d22b5fe3bc&limit=0&filters=%7B%22StichtagDatJahr%22%3A%222025%22%2C%22Rasse1Text%22%3A%22Wasserhund+der+Romagna%22%2C%22Rassetyp2Cd%22%3A%22UN%22%7D) |
| Labradors in Zurich, 2025, by first breed | 641 | [open](https://data.stadt-zuerich.ch/api/3/action/datastore_search?resource_id=c51195fd-e3a6-4673-b7d9-b8d22b5fe3bc&limit=0&filters=%7B%22StichtagDatJahr%22%3A%222025%22%2C%22Rasse1Text%22%3A%22Labrador+Retriever%22%7D) |
| Lagotto licence records in New York, 2026 | 90 | [open](https://data.cityofnewyork.us/resource/nu7n-tubp.json?$select=count%28*%29&$where=extract_year%3D%272026%27+AND+breedname%3D%27Lagotto+Romagnolo%27) |

Then find the first six on the page: the table and the first list have them, and the 641 is
under "How the counting was done". New York's 90 becomes 83 once repeat licences
are removed, which is 0.09% of 89,041 dogs.

Recounted on 25 December 2026: the published script gave the same file from fresh
downloads, and a second count written separately agreed for the Zurich poodles,
dachshunds, small spitz, Lagotto, Westie, Cairn, Labrador, poodle crosses and totals.

## Zurich: email opendata@zuerich.ch

That is the contact on the data set's own page, which lists five showcases.

**Subject:** Showcase zum Datensatz «Hundebestände der Stadt Zürich»

> Guten Tag
>
> PawLabs, eine Website über Hunderassen, hat die Hundebestände der Stadt Zürich seit 2014 ausgewertet und mit New York verglichen (auf Englisch):
> https://pawlabs.org/guides/zurich-and-new-york-dogs
>
> Von 2014 bis 2025 stiegen die Pudelmischlinge von 79 auf 577 und der Lagotto von 48 auf 144. Alte und neue Rassenamen sind zusammengezählt. Skript und Zahlen sind frei verfügbar. Beim Skript und beim Text hat eine KI geholfen.
>
> Passt das als Showcase zum Datensatz «Hundebestände der Stadt Zürich, seit 2014»?
>
> Noch ein Hinweis zu den Daten: 87 der 88 «Pudelpointer» von 2014 sind als kleinwüchsig erfasst und dürften Pudel sein.
>
> Freundliche Grüsse
> PawLabs

## When to stop

No more city pages if neither gallery lists this one by 31 May 2027.
