/**
 * Validate the donation addresses in data/donate.json.
 *
 *   npx tsx scripts/check-donate.ts          (npm run check:donate; runs in prebuild)
 *
 * Fails the build on an address that does not check out. Passes when both are
 * empty — that just means donations are switched off.
 */
import { DONATE_ENABLED, WALLETS, donateProblems, validBitcoinAddress, validSolanaAddress } from '../src/lib/donate';

// The validators themselves, against published example addresses, so a bug in
// them cannot wave a bad address through or block a good one.
const selfTest: [string, boolean, boolean][] = [
  ['bitcoin 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa', validBitcoinAddress('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa'), true],
  ['bitcoin 3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy', validBitcoinAddress('3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy'), true],
  ['bitcoin bc1q segwit', validBitcoinAddress('bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq'), true],
  ['bitcoin bc1p taproot', validBitcoinAddress('bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0'), true],
  ['bitcoin, one character changed', validBitcoinAddress('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNb'), false],
  ['bitcoin bech32, one character changed', validBitcoinAddress('bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdx'), false],
  ['solana system program', validSolanaAddress('11111111111111111111111111111111'), true],
  ['solana token program', validSolanaAddress('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'), true],
  ['solana with an invalid character', validSolanaAddress('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5D0'), false],
  ['an ethereum address is not a solana one', validSolanaAddress('0x52908400098527886E0F7030069857D2E4169EE7'), false],
];
const broken = selfTest.filter(([, got, want]) => got !== want);
if (broken.length) {
  console.error('  ✗ address validators failed their own test:');
  for (const [name, got, want] of broken) console.error(`      ${name}: got ${got}, expected ${want}`);
  process.exit(1);
}

const problems = donateProblems();
if (problems.length) {
  console.error('  ✗ data/donate.json:');
  for (const p of problems) console.error(`      ${p}`);
  process.exit(1);
}
console.log(
  DONATE_ENABLED
    ? `  ✓ donations on: ${WALLETS.map((w) => `${w.symbol} ${w.address.slice(0, 6)}…${w.address.slice(-6)}`).join(', ')}`
    : '  · donations off (no addresses in data/donate.json)',
);
