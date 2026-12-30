/**
 * Emails timed to a puppy's age, for people who left its birth date.
 *
 * The four stage emails are built from STAGES in puppy-plan.ts, so they always
 * match the plan page and the printable. The other three use facts from the same
 * page, with its sources. Sent by scripts/send-series.ts. A subscriber's place is
 * stored as a number, so do not reorder this list.
 */
import type { Letter } from '../../cms/src/lib/emails';
import { NEW_THINGS, STAGES } from './puppy-plan';

export interface Reminder extends Letter {
  /** Age in weeks when it is sent. */
  from: number;
  /** Age in weeks when it stops being useful, for people who sign up late. */
  until: number;
  /** What the sign-up box says about it. */
  about: string;
}

const PLAN = '/guides/puppy-first-year-plan';

const stage = (i: number, from: number, until: number, subject: string, about: string): Reminder => {
  const s = STAGES[i];
  return {
    from, until, about, subject,
    paragraphs: [`From ${s.age}: ${s.meals}. ${s.food}`],
    lists: [['With the vet', s.vet], ['At home', s.learn]],
    button: [`${PLAN}#stages`, 'See the whole plan'],
    after: "Your vet's advice comes first. They know your puppy.",
  };
};

export const REMINDERS: Reminder[] = [
  stage(0, 8, 13, "Your puppy's first weeks at home", 'settling in, meals and the first vet visit'),
  {
    from: 10, until: 13, about: 'new people, places and sounds to meet',
    subject: 'The best weeks for meeting new things',
    paragraphs: [
      'Puppies adapt most easily to new people, animals and places in their first three months. Keep each meeting calm and short.',
      'If your puppy freezes, hides or pulls away, move further off and try another day. Until its vaccines are finished, avoid dog parks and dogs you do not know.',
    ],
    lists: [['Some to try this week', NEW_THINGS.map((g) => g.items[0])]],
    button: [`${PLAN}#socialisation`, 'See the full list'],
  },
  stage(1, 13, 26, 'Three months old: what changes now', 'three meals a day, and more training'),
  {
    from: 15, until: 18, about: 'the last puppy vaccine',
    subject: 'Is the last puppy vaccine booked?',
    paragraphs: [
      'The World Small Animal Veterinary Association recommends giving the last puppy dose at 16 weeks of age or older, and another vaccine at 26 weeks or later.',
      "If you don't have a date yet, this is a good week to call your vet. They set the exact dates, and can tell you which other vaccines are needed where you live.",
    ],
    button: [`${PLAN}#vet`, 'Questions to ask the vet'],
  },
  stage(2, 26, 39, 'Six months old: what changes now', 'two meals a day, and what to ask the vet'),
  stage(3, 39, 52, 'Nine months old: the teenager', 'adult food, and patience'),
  {
    from: 52, until: 56, about: 'the first birthday and the one-year check-up',
    subject: 'Happy first birthday to your dog',
    paragraphs: [
      'A one-year-old dog is closer to 15 in human years than to seven.',
      'If you have not booked the one-year check-up, now is the time. Ask when the next vaccines are due, and whether your dog is a healthy weight.',
      "This is the last puppy reminder. Thank you for reading them. If they helped, or if something was missing, reply and tell us.",
    ],
    button: ['/tools/dog-age-calculator', "Work out your dog's age"],
  },
];

const DAY = 864e5;

/** The next reminder to send, or null. At least three days pass between two emails. */
export function dueReminder(now: number, born: string, step: number, last?: string): number | null {
  if (last && now - Date.parse(last) < 3 * DAY) return null;
  const weeks = (now - Date.parse(born)) / DAY / 7;
  const i = REMINDERS.findIndex((r, n) => n >= step && weeks >= r.from && weeks < r.until);
  return i < 0 ? null : i;
}
