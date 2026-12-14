# Server

The server is the Express and TypeScript API. It serves products and orders, validates checkout input, manages stock, and uses MongoDB through Mongoose when a database is available.

## Requirements

- Node.js 22.13+ or 24 with npm 11
- npm
- MongoDB for persistent products and orders (optional for local development)

## Setup

From the repository root:

```powershell
npm install
npm install --prefix server
```

Create `server/.env` from the example:

```powershell
Copy-Item server\.env.example server\.env
```

Available settings:

```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

Set `MONGODB_URI` to a local or hosted MongoDB connection string when persistence is needed. Set `CORS_ORIGIN` to the exact origin serving the client. Do not commit `.env` or credentials.

Start both applications from the repository root with `npm run dev`, or start only the API from `server/`:

```powershell
npm run dev
```

The API listens on port `5000` by default. Check `http://localhost:5000/health` for server status.

## Database behavior

The server starts even if MongoDB is unavailable. In that case:

- Product requests use the six sample products defined by the API.
- Orders are held in memory.
- Product stock changes and orders are lost when the server restarts.

With MongoDB connected, products and orders are stored in the database. If the products collection is empty, the product list endpoint returns the sample products.

## API

All API paths are under `/api`.

### Products

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/products` | List products |
| `GET` | `/api/products/:id` | Get a product |
| `POST` | `/api/products` | Create a product |
| `PUT` | `/api/products/:id` | Update a product |
| `DELETE` | `/api/products/:id` | Delete a product |

Create and update product data uses `name`, `description`, `price`, `image`, and `stock`.

### Orders

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/orders` | List orders |
| `GET` | `/api/orders/:id` | Get an order |
| `POST` | `/api/orders` | Place an order |
| `PUT` | `/api/orders/:id` | Update order status |
| `DELETE` | `/api/orders/:id` | Delete an order |

Place an order with customer details and product IDs with quantities:

```json
{
  "customer": {
    "name": "Customer Name",
    "email": "customer@example.com",
    "phone": "1234567890",
    "address": "Street address",
    "city": "City",
    "pincode": "123456"
  },
  "items": [
    { "productId": "1", "quantity": 1 }
  ]
}
```

Order statuses are `pending`, `processing`, `shipped`, `delivered`, and `cancelled`.

## Source layout

- `src/index.ts` — Express app, CORS, health endpoint, and route registration
- `src/routes/` — product and order endpoints
- `src/models/` — Mongoose product and order schemas
- `src/config/database.ts` — MongoDB connection
- `src/middleware/` — request error handling

## Commands

Run these from `server/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the TypeScript development server |
| `npm run build` | Compile TypeScript into `dist/` |
| `npm start` | Run the compiled server |
| `npm test` | Run Vitest tests |
| `npm run lint` | Run ESLint on `src/` |

The root `npm run build`, `npm test`, and `npm run lint` scripts run the corresponding client and server commands.
