# Pump.fun Holders Bot

Distributes an SPL token across many unique wallets (holder distribution) by executing configurable micro-buys on the Pump.fun bonding curve and the PumpSwap AMM after migration.

![demo](./assets/demo.svg)

> For research, testing and use on your own projects. Follow the rules of the platforms you use.

## Features

- 👥 **Holder distribution** — spreads a token across a configurable target number of unique wallet addresses via small on-chain buys.
- 🔀 **Fresh HD wallets** — each buy can use a freshly derived HD wallet, so activity is distributed across many unique addresses; imported wallets are also supported.
- 🎚️ **Configurable buy sizing** — per-buy amounts are drawn from a configurable range rather than a fixed value.
- ⏳ **Paced scheduler** — buys are spread over time at a configurable rate instead of all at once.
- 🔁 **Curve + AMM aware** — detects the Pump.fun → PumpSwap migration when the bonding curve completes and continues executing on the AMM.
- 🛡️ **Hold configuration** — wallets can be configured to hold rather than sell.
- 🥷 **Jito bundle submission** — atomic, ordered transaction execution via Jito bundles.
- ♻️ **RPC resilience** — rate-limited RPC pool with retry/backoff to handle throttling at scale.
- 🔑 **Token account handling** — automatic ATA creation and balance checks via `@solana/spl-token`.
- 📣 **Telegram notifications** — optional milestone alerts as the holder count progresses.
- 🖥️ **Web control panel** — a Next.js UI for configuring targets, buy ranges and pacing, and monitoring progress.

## How it works

Point the bot at a token mint and set a target holder count, a buy-size range and a pacing rate. It executes small buys from unique wallets against the Pump.fun bonding curve, submitting transactions as atomic Jito bundles through a rate-limited RPC pool with retry handling. When the bonding curve completes and the token migrates to PumpSwap, the bot detects the migration and continues executing on the AMM.

## Tech

TypeScript · `@solana/web3.js` · `@solana/spl-token` · Pump.fun bonding curve · PumpSwap AMM · Jito bundles · Next.js.

## Usage

```bash
git clone https://github.com/yegor104/pumpfun-holders-bot.git
cd pumpfun-holders-bot
npm install
cp .env.copy .env      # RPC_URL, FUND_PRIVATE_KEY, TOKEN_MINT, TARGET_HOLDERS
npm start
```

> Public build runs in demo mode. Full version available on request.

## Contact

Questions or full version — Telegram: [@crypto_coruption](https://t.me/crypto_coruption).

---

<sub>⚠️ Disclaimer: provided as-is, without warranty. The operator assumes full responsibility for use and for compliance with the rules and laws of their jurisdiction.</sub>
