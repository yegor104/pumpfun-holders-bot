import { Connection, Keypair } from "@solana/web3.js";
import { BotConfig } from "./config";
import { freshHolder } from "./wallets";

/**
 * Holders engine — seeds unique holder wallets with tiny buys on the
 * Pump.fun bonding curve (and PumpSwap after migration).
 *
 * NOTE: this public build ships the demo engine. The production path
 * (Pump.fun curve buy instruction building, PumpSwap AMM routing after
 * migration, Jito private submission, the drip scheduler, natural bag-size
 * distribution shaping and the rate-limited funding pool) is part of the
 * licensed release.
 * Full version: Telegram @crypto_coruption
 */

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function short(kp: Keypair): string {
  return kp.publicKey.toBase58().slice(0, 4);
}

async function demoSeed(amountSol: number, holder: Keypair, venue: string) {
  // Demo build: simulate seeding one holder. No transaction is signed or sent.
  await sleep(120 + Math.random() * 260);
  console.log(
    `   + holder ${short(holder)}…  bought ${amountSol.toFixed(4)} SOL  ·  ${venue}  (simulated)`
  );
}

export async function runHoldersEngine(conn: Connection, cfg: BotConfig): Promise<void> {
  if (!cfg.licenseKey) {
    console.log("⚠  No LICENSE_KEY — running in DEMO mode (simulated holders, no on-chain buys).");
    console.log("   Unlock the full engine → Telegram @crypto_coruption\n");
  }

  const target = cfg.targetHolders;
  const delayPerHolder = Math.max(50, Math.floor(60000 / Math.max(1, cfg.holdersPerMinute)));
  let holders = 0;
  let venue = cfg.venue === "curve" ? "curve" : "curve"; // starts on the bonding curve

  console.log(`▸ target: ${target} unique holders  ·  drip ${cfg.holdersPerMinute}/min\n`);

  while (holders < target) {
    // In the licensed build, funding + buys run in parallel lanes (cfg.concurrency)
    // and the drip scheduler spaces them out for organic-looking growth.
    const holder = freshHolder();
    const buySize = rand(cfg.buyMin, cfg.buyMax);
    await demoSeed(buySize, holder, venue);
    holders++;

    // Auto-migration awareness: when the curve completes, the licensed engine
    // detects the Pump.fun → PumpSwap migration and keeps seeding on the AMM.
    if (cfg.venue === "auto" && venue === "curve" && holders >= Math.floor(target * 0.6)) {
      venue = "pumpswap";
      console.log("   ↻ bonding curve migrated → continuing on PumpSwap\n");
    }

    if (holders % 250 === 0) {
      const pct = ((holders / target) * 100).toFixed(1);
      console.log(`   ── progress ${holders}/${target} (${pct}%) unique holders ──\n`);
    }

    await sleep(delayPerHolder);
  }

  console.log(`\n✓ done — ${holders} unique holders seeded. Full engine → @crypto_coruption`);
}
