# Verdora - Plant E-Commerce

Verdora is a full-stack plant storefront built for the Session 2 assignment. Customers can browse plants, add items to a cart that survives page refreshes, and place an order through a validated checkout form.

- [Client](./client/README.md): Next.js, React, TypeScript, CSS Modules, and Zustand.
- [Server](./server/README.md): Node.js, Express, TypeScript, and MongoDB with Mongoose.

## Run locally

Install Node.js 22.13+ or 24 with npm 11. From the repository root, run these commands in PowerShell:

```powershell
npm install
npm ci --prefix client
npm ci --prefix server
Copy-Item client\.env.example client\.env.local
Copy-Item server\.env.example server\.env
npm run dev
```

Open the storefront at [http://localhost:3000](http://localhost:3000). Check the API at [http://localhost:5000/health](http://localhost:5000/health).

MongoDB is optional for local development. Set `MONGODB_URI` in `server/.env` to use persistent storage. Without a database connection, the API serves sample products and keeps orders in memory until the server restarts. Do not commit local environment files or credentials.

## Build and test

Run `npm run build` to build both apps or `npm test` to run the client and server test suites.
