# Dog noise fear by breed: fireworks and thunder

**Subtitle:** How often 75 dog breeds are afraid, from a survey of 13,715 dogs
**Licence:** CC BY 4.0
**Tags:** animals, psychology, beginner, data visualization
**Update frequency:** Never

## About this dataset

Which dogs are most often afraid of fireworks and thunder? This dataset has 75 breeds and varieties, each with at least 50 dogs in the survey, with 95% ranges so you can see how sure each figure is.

Researchers at the University of Helsinki asked owners in Finland whether their dog showed fear of fireworks and thunder, and how often. Their paper compares the breeds with more than 200 dogs. They also shared the anonymised answers, and PawLabs counted every breed or variety with at least 50 dogs.

Across all 13,715 dogs, 25.8% were often afraid of fireworks and 16.7% of thunder.

## Files

**dog_noise_fear_by_breed.csv** (75 rows)

| Column | Meaning |
|---|---|
| breed | Breed or variety. Poodles, Dachshunds and Collies are split by variety, as in the survey |
| dogs_surveyed | Dogs of that breed in the survey |
| fireworks_often_afraid | Dogs whose owner said they were afraid of fireworks at least "often" (40 to 60% of the time or more) |
| fireworks_pct | The same as a percentage of the dogs surveyed |
| fireworks_pct_low, fireworks_pct_high | 95% range for that percentage |
| thunder_... | The same four columns for thunder |

**dog_noise_fear_by_age.csv** (5 rows): the same counts by age group, for all dogs.

## Things to know before you use it

- Owners volunteered, and all the dogs lived in Finland.
- These are owners' reports of how often a dog is afraid, not how badly.
- With 75 breeds, a few will look high or low by luck. Use the ranges.
- About 1,000 dogs had no clear grade for each noise. They count as not often afraid.

## Source and credit

Salonen M et al. (2020), *Prevalence, comorbidity, and breed differences in canine anxiety in 13,700 Finnish pet dogs*, Scientific Reports, https://doi.org/10.1038/s41598-020-59837-z (CC BY 4.0). Breed and age counts by PawLabs.

Charts and method: https://pawlabs.org/guides/dogs-scared-of-fireworks-by-breed?from=kaggle

## Ideas to try

- Do breeds afraid of fireworks also fear thunder?
- Which breeds differ from the average once you allow for the size of the sample?
- How does fear change with age?
