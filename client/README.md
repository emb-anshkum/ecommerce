# Client

The client is the Verdora storefront, built with Next.js 14, React 18, TypeScript, CSS Modules, Axios, and Zustand.

## Requirements

- Node.js 18 or newer
- The API server running at `http://localhost:5000` (see [server README](../server/README.md))

## Setup

From the repository root, install the root, client, and server dependencies:

```powershell
npm install
npm install --prefix client
npm install --prefix server
```

Create `client/.env.local` from the example:

```powershell
Copy-Item client\.env.example client\.env.local
```

Set the API base URL in `client/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start both applications from the repository root:

```powershell
npm run dev
```

Or start only the client from `client/`:

```powershell
npm run dev
```

The client uses port `3000` by default. If Next.js selects another port, set the server's `CORS_ORIGIN` to that exact origin.

## Routes and data flow

- `/` loads products from `GET /api/products`, displays the storefront, and lets customers add products to the cart.
- `/checkout` collects delivery details and sends the order to `POST /api/orders`.
- `/order-success?id=<order-id>` loads the placed order from `GET /api/orders/:id`.
- Unknown paths show the branded 404 page.
- Cart contents are managed by Zustand and persisted in browser storage.

The client does not currently have a separate product-detail or collection route.

## Source layout

- `src/app/` — routes, layouts, global styles, and page styles
- `src/components/` — storefront, navigation, cart, checkout, and shared UI
- `src/hooks/` — product loading and add-to-cart behavior
- `src/lib/` — API client, formatting, and site content
- `src/store/` — persisted cart state
- `src/types/` — product, cart, customer, and order types
- `public/images/` — product photography

## Commands

Run these from `client/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm test -- --runInBand` | Run Jest and React Testing Library tests |
| `npm run lint` | Run `next lint` |

The root `npm run build`, `npm test`, and `npm run lint` scripts run the corresponding client and server commands.

## Troubleshooting

- If products do not load, check that `http://localhost:5000/health` responds and that `NEXT_PUBLIC_API_URL` points to the API.
- If the browser reports a CORS error, set `CORS_ORIGIN` in `server/.env` to the client origin, then restart the server.
- Keep secrets and local overrides in `.env.local`; do not commit them.
