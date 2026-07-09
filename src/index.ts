import { Connection } from "@solana/web3.js";
import { loadConfig } from "./config";
import { loadFundWallet, getBalanceSol } from "./wallets";
import { runHoldersEngine } from "./engine";

async function main() {
  console.log("┌───────────────────────────────────────┐");
  console.log("│           Pump.fun Holders Bot          │");
  console.log("│   thousands of unique curve holders     │");
  console.log("└───────────────────────────────────────┘\n");

  const cfg = loadConfig();
  const conn = new Connection(cfg.rpcUrl, "confirmed");

  const fund = loadFundWallet(cfg.fundPrivateKey);
  const bal = await getBalanceSol(conn, fund);
  console.log(`Fund wallet : ${fund.publicKey.toBase58()}`);
  console.log(`Balance     : ${bal.toFixed(4)} SOL`);
  console.log(`Token mint  : ${cfg.tokenMint}`);
  console.log(`Target      : ${cfg.targetHolders} unique holders`);
  console.log(`Buy size    : ${cfg.buyMin}–${cfg.buyMax} SOL`);
  console.log(`Drip        : ${cfg.holdersPerMinute}/min  ·  lanes ${cfg.concurrency}`);
  console.log(`Venue       : ${cfg.venue === "auto" ? "curve → PumpSwap (auto)" : "bonding curve"}`);
  console.log(`Wallets     : ${cfg.walletMode === "old" ? "old pool (CSV)" : "fresh HD (unique)"}\n`);

  await runHoldersEngine(conn, cfg);
}

main().catch((e) => {
  console.error("Fatal:", e.message);
  process.exit(1);
});
