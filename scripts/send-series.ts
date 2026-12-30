/**
 * Send each subscriber the next email of the series, if one is due.
 *
 *   npx tsx scripts/send-series.ts --dry    # who would get what, without addresses
 *   npx tsx scripts/send-series.ts          # daily, from pawlabs-emails.timer
 *
 * The emails and their timing are in cms/src/lib/emails.ts. A subscriber's place
 * is kept in Brevo: SERIES is how many they have had, SERIES_ON the day of the last.
 */
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { brevo } from '../cms/src/lib/brevo';
import { SERIES, dueLetter, sendMail, seriesMail } from '../cms/src/lib/emails';

const ROOT = process.env.PAWLABS_ROOT ?? '/srv/pet';
/** People who joined before this never heard from us, so a series now would come out of nowhere. */
const START = '2026-12-01';
const MAX_PER_RUN = 100;
const dry = process.argv.includes('--dry');

interface Contact { email: string; createdAt: string; emailBlacklisted: boolean; attributes: { SERIES?: number; SERIES_ON?: string } }

async function main() {
  process.loadEnvFile(path.join(ROOT, 'cms/.env'));
  if (!process.env.BREVO_API_KEY || !process.env.PAYLOAD_SECRET) throw new Error('BREVO_API_KEY or PAYLOAD_SECRET missing');

  if (!dry) {
    const known = (await brevo('GET', '/contacts/attributes')).data as { attributes?: { name: string }[] };
    for (const [name, type] of [['SERIES', 'float'], ['SERIES_ON', 'date']])
      if (!known.attributes?.some((a) => a.name === name)) await brevo('POST', `/contacts/attributes/normal/${name}`, { type });
  }

  const contacts: Contact[] = [];
  for (let offset = 0; ; offset += 500) {
    const res = await brevo('GET', `/contacts?limit=500&offset=${offset}&sort=asc`);
    if (!res.ok) throw new Error(`Brevo answered ${res.status} for the contact list`);
    const page = (res.data as { contacts: Contact[] }).contacts;
    contacts.push(...page);
    if (page.length < 500) break;
  }

  const now = Date.now();
  const active = contacts.filter((c) => !c.emailBlacklisted && c.createdAt >= START);
  const due = active.flatMap((c) => {
    const step = dueLetter(now, c.createdAt, c.attributes.SERIES ?? 0, c.attributes.SERIES_ON);
    return step === null ? [] : [{ c, step }];
  });
  console.log(`[series] ${active.length} subscribers, ${due.length} due`);

  let failed = 0;
  for (const { c, step } of due.slice(0, MAX_PER_RUN)) {
    console.log(`[series] email ${step + 1} of ${SERIES.length}, joined ${c.createdAt.slice(0, 10)}`);
    if (dry) continue;
    const at = `/contacts/${encodeURIComponent(c.email)}`;
    // Note the place first: a crash then skips one email instead of sending it twice.
    const mark = await brevo('PUT', at, { attributes: { SERIES: step + 1, SERIES_ON: new Date(now).toISOString().slice(0, 10) } });
    if (mark.ok && (await sendMail(c.email, (link) => seriesMail(step, link)))) continue;
    failed++;
    if (mark.ok) await brevo('PUT', at, { attributes: { SERIES: step, SERIES_ON: c.attributes.SERIES_ON ?? '' } });
  }
  if (failed) throw new Error(`${failed} of ${due.length} emails were not sent`);
}

main().catch((err: Error) => {
  console.error(`[series] ${err.message}`);
  if (!dry) execFileSync('bash', [path.join(ROOT, 'scripts/notify.sh'), 'PawLabs subscriber emails FAILED'], { input: err.message, stdio: ['pipe', 'inherit', 'inherit'] });
  process.exit(1);
});
