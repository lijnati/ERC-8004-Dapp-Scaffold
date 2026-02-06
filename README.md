# ERC-8004 Dapp Scaffold

This repo contains:

- `contracts/` Hardhat project with ERC-8004-style Identity, Reputation, and Validation registries.
- `web/` Next.js app that connects to those registries.

## Quick start

1. Install dependencies (requires network access):
   - `cd contracts && npm install`
   - `cd ../web && npm install`
2. Run a local chain:
   - `cd contracts && npm run node`
3. Deploy contracts:
   - `cd contracts && npm run deploy:local`
4. Update addresses in `web/src/lib/contracts.ts`
5. Start the frontend:
   - `cd web && npm run dev`

## Deployment

- Configure `contracts/.env` with `SEPOLIA_RPC_URL` and `PRIVATE_KEY`.
- Deploy with `npm run deploy:sepolia`.
- Update `web/src/lib/contracts.ts` with the deployed addresses.

## Notes

- The registry contracts are aligned with the ERC-8004 draft: identity is ERC-721 with a URI, and reputation/validation are separate registries.
- These contracts are a minimal reference implementation meant for rapid iteration.
