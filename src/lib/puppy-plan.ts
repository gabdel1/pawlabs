/**
 * The first-year puppy plan: one list of facts for the guide page and for the
 * printable (scripts/generate-puppy-plan.ts), so the two cannot disagree.
 *
 * Every dated fact comes from a source in SOURCES. Growth percentages are left
 * out on purpose: ours were measured from WALTHAM's copyrighted charts, so the
 * plan points to the calculator instead. No doses, and no neutering age: both
 * are for a vet.
 */
export interface Stage {
  age: string;
  title: string;
  meals: string;
  food: string;
  vet: string[];
  learn: string[];
}

export const STAGES: Stage[] = [
  {
    age: '8 to 12 weeks',
    title: 'Settling in',
    meals: '4 meals a day',
    food: 'Puppy food. Ask what your puppy ate before it came home.',
    vet: ['Book a first check-up', 'Puppy vaccines, every 2 to 4 weeks', 'Worm checks, until your vet says it is clear'],
    learn: ['Meet new people, places and sounds, calmly', 'Join a puppy class, once your vet agrees', 'Start toilet training on day one'],
  },
  {
    age: '3 to 6 months',
    title: 'Learning fast',
    meals: '3 meals a day',
    food: 'Puppy food.',
    vet: ['Last puppy vaccine, at 16 weeks or older', 'Ask about rabies and any vaccines needed locally', 'Get used to having teeth brushed'],
    learn: ['Practise sit, stay and come', 'Keep meeting new things', 'Longer gaps between toilet trips'],
  },
  {
    age: '6 to 9 months',
    title: 'Growing up',
    meals: '2 meals a day',
    food: 'Puppy food. Small breeds may change to adult food from 7 to 9 months.',
    vet: ['Ask about a vaccine at 26 weeks or later', 'Ask whether and when to neuter', 'Weigh in, and check body shape'],
    learn: ['Practise in busier places', 'Reward coming back, every time', 'Expect some rules to be tested'],
  },
  {
    age: '9 to 12 months',
    title: 'The teenager',
    meals: '2 meals a day',
    food: 'Large breeds often stay on puppy food until 12 to 14 months.',
    vet: ['Ask when to change to adult food', 'Book the one-year check-up', 'Ask when the next vaccines are due'],
    learn: ['Keep training: adolescence starts at about 8 to 12 months', 'Be patient. Most dogs are not socially mature until about three', 'Keep meeting people and dogs'],
  },
];

/** When a young puppy needs to go out. Merck Veterinary Manual. */
export const TOILET_TIMES = ['First thing in the morning', 'After every meal', 'After a big drink', 'After every nap', 'After playing', 'Last thing at night', 'In the night, while very young'];

export const FIRST_WEEK = [
  'Book a vet check-up and bring any vaccine and worming records',
  'Keep to the food your puppy already eats',
  'Set up a bed or crate in a quiet corner',
  'Choose one toilet spot and go there every time',
  'Praise your puppy as soon as it goes outside',
  'Never punish an accident. Clean it up and go out sooner next time',
  'Move medicines, chocolate and small objects out of reach',
  'Check that the microchip shows your name and number',
  'Touch paws, ears and mouth gently for a few seconds a day',
  'Let your puppy sleep. Give it time alone in a safe place, too',
];

export const VET_QUESTIONS = [
  'Which vaccines does my puppy need here, and when?',
  'When can my puppy walk where other dogs go?',
  'When can we start a puppy class?',
  'How often should we check for worms?',
  'What do we need for fleas and ticks?',
  'Is my puppy a healthy weight?',
  'Whether and when should we neuter?',
  'Who do I call at night or at the weekend?',
];

/** Kinds of experience named by the AVSAB; the examples are ours. */
export const NEW_THINGS: { group: string; items: string[] }[] = [
  { group: 'People', items: ['Someone in a hat', 'Someone with a beard', 'Someone with glasses', 'Someone in a uniform', 'Someone with a stick or wheelchair', 'A calm child, with an adult'] },
  { group: 'Animals', items: ['A calm, vaccinated adult dog', 'Another vaccinated puppy', 'A cat, from a distance', 'Birds', 'Farm animals, from a distance', 'Dogs passing by, while carried'] },
  { group: 'Places', items: ['A car ride', 'The vet, just for a treat', 'A friend’s home', 'Outside a school', 'A quiet street', 'A busy street, while carried'] },
  { group: 'Underfoot', items: ['Grass', 'Gravel', 'Shiny floors', 'A metal grate or cover', 'Steps', 'A wobbly cushion'] },
  { group: 'Sounds', items: ['Vacuum cleaner', 'Doorbell', 'Hairdryer', 'Traffic', 'Thunder, recorded and quiet', 'Fireworks, recorded and quiet'] },
  { group: 'Being handled', items: ['Paws held', 'Ears looked at', 'Mouth opened', 'Teeth brushed', 'Brushed all over', 'Collar and lead put on'] },
];

export const NEVER_FEED = ['Chocolate, coffee and caffeine', 'Xylitol (in sugar-free gum and sweets)', 'Grapes and raisins', 'Onions, garlic and chives', 'Macadamia nuts', 'Alcohol', 'Raw yeast dough'];

export const SOURCES = [
  { name: 'Merck Veterinary Manual', label: 'Puppy care', note: 'meals, toilet times, worm checks and training', href: 'https://www.merckvetmanual.com/dog-owners/routine-care-of-dogs/puppy-care' },
  { name: 'Merck Veterinary Manual', label: 'Dental disorders of dogs', note: 'toothbrushing', href: 'https://www.merckvetmanual.com/dog-owners/digestive-disorders-of-dogs/dental-disorders-of-dogs' },
  { name: 'World Small Animal Veterinary Association', label: '2024 guidelines for the vaccination of dogs and cats', note: 'the timing of puppy vaccines', href: 'https://wsava.org/global-guidelines/vaccination-guidelines/' },
  { name: 'American Veterinary Society of Animal Behavior', label: 'Position statement on puppy socialization', note: 'the first three months, and puppy classes', href: 'https://avsab.org/wp-content/uploads/2018/03/Puppy_Socialization_Position_Statement_Download_-_10-3-14.pdf' },
  { name: 'American Kennel Club', label: 'Puppy feeding fundamentals', note: 'when to change to adult food', href: 'https://www.akc.org/expert-advice/nutrition/puppy-feeding-fundamentals/' },
  { name: 'American Kennel Club', label: 'How to potty train a puppy', note: 'how long a puppy can wait', href: 'https://www.akc.org/expert-advice/training/how-to-potty-train-a-puppy/' },
  { name: 'PDSA', label: 'Adolescent dogs', note: 'when dogs become teenagers', href: 'https://www.pdsa.org.uk/pet-help-and-advice/looking-after-your-pet/puppies-dogs/adolescent-dogs' },
  { name: 'ASPCA', label: 'People foods to avoid feeding your pets', note: 'the never-feed list', href: 'https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets' },
];

export const DOWNLOADS = [
  { size: 'A4', file: 'pawlabs-puppy-plan-a4.pdf', where: 'most of the world' },
  { size: 'US Letter', file: 'pawlabs-puppy-plan-letter.pdf', where: 'the US and Canada' },
];
