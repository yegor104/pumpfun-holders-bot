import { Keypair, Connection, LAMPORTS_PER_SOL } from "@solana/web3.js";
import bs58 from "bs58";

/** Load the funding wallet from a base58 secret key. */
export function loadFundWallet(secret: string): Keypair {
  return Keypair.fromSecretKey(bs58.decode(secret));
}

/** Spawn a fresh, unique HD holder wallet (no clustering, no bubble-map footprint). */
export function freshHolder(): Keypair {
  return Keypair.generate();
}

/** Read a wallet SOL balance. */
export async function getBalanceSol(conn: Connection, kp: Keypair): Promise<number> {
  const lamports = await conn.getBalance(kp.publicKey);
  return lamports / LAMPORTS_PER_SOL;
}
