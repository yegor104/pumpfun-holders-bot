import "dotenv/config";

export interface BotConfig {
  rpcUrl: string;
  wsUrl: string;
  fundPrivateKey: string;
  tokenMint: string;
  targetHolders: number;
  buyMin: number;
  buyMax: number;
  holdersPerMinute: number;
  concurrency: number;
  venue: "curve" | "auto";
  walletMode: "fresh" | "old";
  licenseKey: string;
}

function req(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env: ${name} (copy .env.copy → .env and fill it in)`);
  return v;
}

export function loadConfig(): BotConfig {
  return {
    rpcUrl: req("RPC_URL"),
    wsUrl: process.env.WS_URL ?? "",
    fundPrivateKey: req("FUND_PRIVATE_KEY"),
    tokenMint: req("TOKEN_MINT"),
    targetHolders: Number(process.env.TARGET_HOLDERS ?? 5000),
    buyMin: Number(process.env.BUY_MIN ?? 0.001),
    buyMax: Number(process.env.BUY_MAX ?? 0.004),
    holdersPerMinute: Number(process.env.HOLDERS_PER_MINUTE ?? 120),
    concurrency: Number(process.env.CONCURRENCY ?? 8),
    venue: (process.env.VENUE === "curve" ? "curve" : "auto"),
    walletMode: (process.env.WALLET_MODE === "old" ? "old" : "fresh"),
    licenseKey: process.env.LICENSE_KEY ?? "",
  };
}
