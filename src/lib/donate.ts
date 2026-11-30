/**
 * Donation wallets, read from data/donate.json.
 *
 * Build-time only (it reads a file and uses node:crypto): import it from Astro
 * frontmatter and scripts, never from a <script> that ships to the browser.
 *
 * With both addresses empty, donations are off: no nav link, no footer button,
 * no prompts, and /donate is noindexed and left out of the sitemap.
 *
 * The validators are here because a crypto address is the one piece of text on
 * the site where a single wrong character silently sends someone's money
 * nowhere. Bitcoin addresses carry a checksum and are verified against it;
 * Solana addresses have none, so the check is that the address decodes to the
 * 32 bytes a public key must be.
 */
import fs from 'node:fs';
import { createHash } from 'node:crypto';

export interface Wallet {
  key: 'btc' | 'sol';
  name: string;
  symbol: string;
  address: string;
  /** Opens a wallet app with the address filled in. */
  uri: string;
  /** What must not be sent here. */
  warning: string;
}

function readConfig(): { btc: string; sol: string } {
  try {
    const raw = JSON.parse(fs.readFileSync('data/donate.json', 'utf-8'));
    return { btc: String(raw.btc ?? '').trim(), sol: String(raw.sol ?? '').trim() };
  } catch {
    return { btc: '', sol: '' };
  }
}

const config = readConfig();

export const WALLETS: Wallet[] = [
  config.btc && {
    key: 'btc' as const,
    name: 'Bitcoin',
    symbol: 'BTC',
    address: config.btc,
    uri: `bitcoin:${config.btc}`,
    warning: 'Send only Bitcoin (BTC) on the Bitcoin network to this address.',
  },
  config.sol && {
    key: 'sol' as const,
    name: 'Solana',
    symbol: 'SOL',
    address: config.sol,
    uri: `solana:${config.sol}`,
    warning: 'Send only SOL on the Solana network to this address.',
  },
].filter(Boolean) as Wallet[];

export const DONATE_ENABLED = WALLETS.length > 0;

/* ── Address validation ─────────────────────────────────────────────── */

const BASE58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

function base58Decode(text: string): Uint8Array | null {
  let value = 0n;
  for (const char of text) {
    const digit = BASE58.indexOf(char);
    if (digit < 0) return null;
    value = value * 58n + BigInt(digit);
  }
  const bytes: number[] = [];
  while (value > 0n) {
    bytes.unshift(Number(value & 0xffn));
    value >>= 8n;
  }
  // Each leading "1" is a leading zero byte.
  for (const char of text) {
    if (char !== '1') break;
    bytes.unshift(0);
  }
  return Uint8Array.from(bytes);
}

const sha256 = (data: Uint8Array) => createHash('sha256').update(data).digest();

const BECH32 = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';

function bech32Polymod(values: number[]): number {
  const GEN = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];
  let chk = 1;
  for (const v of values) {
    const top = chk >>> 25;
    chk = ((chk & 0x1ffffff) << 5) ^ v;
    for (let i = 0; i < 5; i++) if ((top >>> i) & 1) chk ^= GEN[i];
  }
  return chk >>> 0;
}

/** Native SegWit (bc1q…, bech32) and Taproot (bc1p…, bech32m). */
function validBech32Bitcoin(address: string): boolean {
  if (address !== address.toLowerCase() && address !== address.toUpperCase()) return false;
  const lower = address.toLowerCase();
  if (!lower.startsWith('bc1') || lower.length < 14 || lower.length > 90) return false;
  const data = [...lower.slice(3)].map((c) => BECH32.indexOf(c));
  if (data.some((d) => d < 0) || data.length < 7) return false;
  const hrp = [...'bc'].map((c) => c.charCodeAt(0));
  const checksum = bech32Polymod([...hrp.map((c) => c >>> 5), 0, ...hrp.map((c) => c & 31), ...data]);
  const version = data[0];
  // Witness version 0 uses bech32; every later version uses bech32m.
  if (checksum !== (version === 0 ? 1 : 0x2bc830a3)) return false;
  // Regroup the 5-bit payload into bytes to check the program length.
  let acc = 0;
  let bits = 0;
  let length = 0;
  for (const value of data.slice(1, -6)) {
    acc = (acc << 5) | value;
    bits += 5;
    while (bits >= 8) { bits -= 8; length++; acc &= (1 << bits) - 1; }
  }
  if (bits >= 5 || acc !== 0) return false;
  if (version > 16 || length < 2 || length > 40) return false;
  return version === 0 ? length === 20 || length === 32 : true;
}

/** Legacy (1…) and script (3…) addresses: base58 with a double-SHA-256 checksum. */
function validBase58Bitcoin(address: string): boolean {
  const bytes = base58Decode(address);
  if (!bytes || bytes.length !== 25) return false;
  if (bytes[0] !== 0x00 && bytes[0] !== 0x05) return false;
  const checksum = sha256(sha256(bytes.slice(0, 21))).subarray(0, 4);
  return checksum.every((b, i) => b === bytes[21 + i]);
}

export const validBitcoinAddress = (address: string) =>
  /^bc1/i.test(address) ? validBech32Bitcoin(address) : validBase58Bitcoin(address);

/** A Solana address is a base58-encoded 32-byte public key. There is no checksum. */
export function validSolanaAddress(address: string): boolean {
  if (address.length < 32 || address.length > 44) return false;
  return base58Decode(address)?.length === 32;
}

/** Problems with the configured addresses; empty when they are fine or unset. */
export function donateProblems(): string[] {
  const problems: string[] = [];
  if (config.btc && !validBitcoinAddress(config.btc)) problems.push(`btc: "${config.btc}" is not a valid Bitcoin mainnet address (checksum or format)`);
  if (config.sol && !validSolanaAddress(config.sol)) problems.push(`sol: "${config.sol}" does not decode to a 32-byte Solana public key`);
  return problems;
}
