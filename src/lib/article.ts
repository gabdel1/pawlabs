/** "a Beagle", "an Akita". No breed on the site starts with a "you" sound (as in Eurasier), so the letter is enough. */
export const withArticle = (name: string): string => `${/^[aeiou]/i.test(name) ? 'an' : 'a'} ${name}`;
