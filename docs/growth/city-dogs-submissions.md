# Submitting the city dogs page

The page is https://pawlabs.org/guides/zurich-and-new-york-dogs. Offer it once
to each city's project gallery, by 31 January 2027: New York aims to review
projects in February, May, August and November. You submit both yourself, and
nothing has been sent. Read the page and check a few numbers first, because New
York asks whether you interpreted or changed any AI output.

## New York: https://www.nyc.gov/opendata/get-started/gallery/submit-a-project

**Title:** Which Dogs Live in Zurich and New York?

**Dataset:** NYC Dog Licensing Dataset (nu7n-tubp)

**Description:**

> New York and Zurich both publish their dog registers. This page puts them side
> by side: 24 breeds, their share of each city's dogs, and how they changed in
> Zurich between 2014 and 2025. Poodles lead in both cities once their sizes are
> added together. The Lagotto Romagnolo is 1.4% of Zurich's dogs and 0.09% of
> New York's. Repeat licence records are removed before counting. The counts and
> the Python script that makes them can be downloaded and reused.

**If asked about AI:**

> The counting script and the text were drafted with an AI assistant. I checked
> the figures against the registers and edited the text. The rules for renamed
> breeds, crosses and repeat licences are written out on the page.

Only send that once it is true: spot-check at least five figures yourself, and
change something in the text if you say you edited it.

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

## Zurich: the data set's page, under showcases

https://data.stadt-zuerich.ch/dataset/sid_stapo_hundebestand_od1001 names Open
Data Zürich as its contact.

> Guten Tag
>
> Ich habe die Hundebestände seit 2014 ausgewertet und mit New York verglichen:
> https://pawlabs.org/guides/zurich-and-new-york-dogs (auf Englisch). Pudelmischlinge
> stiegen von 79 auf 577, der Lagotto von 48 auf 144. Alte und neue Rassenamen
> sind zusammengezählt. Skript und Zahlen sind frei verfügbar. Passt das als
> Showcase zum Datensatz?
>
> Noch ein Hinweis zu den Daten: 87 der 88 «Pudelpointer» von 2014 sind als
> kleinwüchsig erfasst und dürften Pudel sein.
>
> Freundliche Grüsse

## When to stop

No more city pages if neither gallery lists this one by 31 May 2027.
