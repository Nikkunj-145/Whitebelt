# 🥋 Stellar White Belt — Pay XLM dApp

A minimal, production-styled Stellar **testnet** dApp that lets you connect your Freighter wallet, view your XLM balance, and send a payment — with full success/failure feedback.

> **Stellar Frontend Challenge — Level 1 (White Belt) submission.**

---

## ✨ Features

- 🔌 **Connect / Disconnect** Freighter wallet
- 💰 **Live XLM balance** from Stellar Horizon (testnet)
- ✉️ **Send XLM** to any G-address with input validation
- ✅ Transaction **success / failure** state with explorer link
- 🎨 Dark glassmorphism UI built with Tailwind
- 🔒 Network-mismatch guard (forces testnet)
- 🚰 Built-in Friendbot link for empty accounts

---

## 🧰 Tech Stack

| Layer        | Tech                                              |
| ------------ | ------------------------------------------------- |
| Framework    | React 18 + Vite + TypeScript                      |
| Styling      | TailwindCSS + Lucide icons                        |
| Wallet       | `@stellar/freighter-api`                          |
| Stellar      | `@stellar/stellar-sdk` (Horizon testnet)          |

---

## 🚀 Setup (run locally)

### Prerequisites

- **Node.js 18+**
- **[Freighter wallet](https://www.freighter.app/)** browser extension, switched to **Testnet**
- A funded testnet account (use [Friendbot](https://friendbot.stellar.org) — the app links you there if your balance is `0`)

### Install & run

```bash
git clone https://github.com/Nikkunj-145/Whitebelt.git
cd Whitebelt
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build

```bash
npm run build
npm run preview
```

---

## 🧭 How it works

1. **Connect** — `requestAccess()` from Freighter returns the active public key. The app verifies the network passphrase matches `Test SDF Network ; September 2015`.
2. **Balance** — `Horizon.Server.loadAccount(publicKey)` returns `balances[]`; we extract the `native` (XLM) entry. A `404` means an unfunded account → balance shown as `0`.
3. **Send** —
   - Build a payment transaction with `TransactionBuilder` + `Operation.payment()`.
   - Sign it via `freighter.signTransaction(xdr, { networkPassphrase, address })`.
   - Submit the signed XDR with `server.submitTransaction()`.
   - Show the resulting hash + a **Stellar Expert** link.

---

## 📁 Project structure

```
whitebelt/
├── src/
│   ├── components/
│   │   ├── WalletCard.tsx     # Connect / address / balance UI
│   │   └── SendForm.tsx       # Payment form + status
│   ├── lib/
│   │   ├── freighter.ts       # Wallet helpers
│   │   └── stellar.ts         # Horizon / TX builder
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## 📸 Screenshots

### 1. Wallet connection — Freighter approval

When the user clicks **Connect Wallet**, Freighter pops up asking the user to confirm the connection request from the dApp. The app verifies the wallet is on **Testnet** before continuing.

![Wallet connection — Freighter approval prompt](docs/screenshots/01-wallet-confirm.png)

### 2. Transaction successful — XLM payment confirmed

After signing and submitting an XLM payment, the dApp displays a **success state** with the transaction hash and a direct link to view it on **Stellar Expert**.

![Transaction successful with hash and explorer link](docs/screenshots/02-transaction-success.jpeg)

---

## ✅ Submission checklist (White Belt)

- [x] Freighter wallet integrated
- [x] Stellar Testnet enforced
- [x] Connect + Disconnect implemented
- [x] XLM balance fetched & displayed
- [x] XLM transaction on testnet
- [x] Success / failure feedback with tx hash + explorer link
- [x] Public GitHub repo + README
- [x] Screenshots added (`docs/screenshots/`)

---

## 📜 License

MIT © Nikkunj
