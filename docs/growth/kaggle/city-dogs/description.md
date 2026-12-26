# Dogs of Zurich and New York by breed

**Subtitle:** 24 breeds and poodle crosses in two city dog registers, 2014 to 2026
**Licence:** CC BY 4.0
**Tags:** animals, cities and urban areas, beginner, data visualization
**Update frequency:** Annually

## About this dataset

Zurich and New York both publish their dog registers, but the two are hard to compare. This dataset puts them side by side: 24 breeds and poodle crosses, for each year from 2014 to 2025 in Zurich and for 2026 in New York.

## Files

**city_dogs_by_breed.csv** (325 rows)

| Column | Meaning |
|---|---|
| city | Zurich or New York |
| year | Zurich: dogs registered on 31 December. New York: licence records for 2026, as updated in July 2026 |
| breed | Breed, with sizes and renamed breeds added together |
| dogs | Dogs of that breed with no second breed recorded |
| all_dogs_in_city | All dogs counted in that city and year |
| pct_of_city_dogs | dogs as a percentage of all_dogs_in_city |

**count_city_dogs.py**: the Python script that downloads both registers and makes the counts. It needs only the standard library.

## How the registers were made comparable

- New York lists licences, not dogs, so a renewal appears twice. Records with the same name, birth year, breed and ZIP code count once.
- Zurich renamed many breeds in 2025. Old and new names are added together.
- A dog with a second breed recorded counts as a cross, not as either breed.
- In 2014 Zurich's file marks 87 of its 88 Pudelpointers, a large gun dog, as small. Those are counted as poodles or poodle crosses.

## Things to know before you use it

- The breed is what the register says, not a DNA result.
- New York covers licensed dogs only.
- Zurich records a second breed far more often now than in 2014, so part of the rise in poodle crosses may be better record keeping.
- Small numbers jump about from year to year.

## Sources and credit

- Hundebestände der Stadt Zürich, Open Data Zürich (CC0): https://data.stadt-zuerich.ch/dataset/sid_stapo_hundebestand_od1001
- NYC Dog Licensing Dataset, Department of Health and Mental Hygiene, NYC Open Data: https://data.cityofnewyork.us/d/nu7n-tubp

Counts by PawLabs. Charts and method: https://pawlabs.org/guides/zurich-and-new-york-dogs?from=kaggle

## Ideas to try

- Which breeds are gaining or losing ground in Zurich?
- Which breeds are common in one city and rare in the other?
