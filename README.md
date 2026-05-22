# Green Cart Organics

Farm-to-city fresh produce supply chain and delivery management platform connecting customers, village farmers, delivery drivers, and admins.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Zustand, Axios, Lucide React, Recharts, React Hot Toast
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt

## Features

- Role-based dashboards (Customer, Farmer, Driver, Admin)
- Customer ordering with cart, checkout, and order tracking
- Bulk order grouping by product + delivery date + area
- Farmer assignment based on quota, availability, and product
- Multi-farm pickup trips and area-wise delivery routes
- Privacy: farmers never see customer details; customers never see farmer details
- Admin supply chain tracking, reports, and complaint management

## Setup

### Prerequisites

- Node.js 18+
- **No MongoDB install required**  default mode uses local JSON seed files + in-memory database

### Environment Variables

**server/.env**
```
PORT=5000
USE_LOCAL_DB=true
AUTO_SEED=true
MONGO_URI=mongodb://127.0.0.1:27017/green_cart_organics
JWT_SECRET=supersecretkey
CLIENT_URL=http://localhost:5173
```

- `USE_LOCAL_DB=true`  loads seed from `server/seed/data/*.json` into an in-memory DB (no MongoDB install)
- `USE_LOCAL_DB=false`  uses real MongoDB at `MONGO_URI`
- `AUTO_SEED=true`  seeds on server start when DB is empty

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
```

### Install & Run Backend

```bash
cd server
npm install
npm run dev
```

Seed runs automatically on first start. Edit JSON files in `server/seed/data/` to change sample data:

- `products.json`  catalog
- `users.json`  admin, customers, farmers, drivers
- `quotas.json`  farmer daily limits
- `orders.json`  sample customer orders

Manual seed (optional):

```bash
npm run seed
```

### Install & Run Frontend

```bash
cd client
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Deploy on Render

1. [dashboard.render.com](https://dashboard.render.com) � **New** � **Blueprint** � repo `ujjwal031/-green-guard-organics`
2. When prompted, paste env vars from `render.env.template` (use your Atlas `MONGO_URI` with `/green_cart_organics`)
3. After deploy, set `CLIENT_URL` = frontend URL and `VITE_API_URL` = `https://YOUR-API.onrender.com/api`, then **redeploy both**
4. API health: `https://YOUR-API.onrender.com/api/health`

## Seed Command

```bash
cd server
npm run seed
```

## Test Credentials

| Role     | Email                       | Password     |
|----------|-----------------------------|--------------|
| Admin    | admin@greencartorganics.com | admin123     |
| Customer | customer1@test.com          | customer123  |
| Customer | customer2@test.com          | customer123  |
| Farmer   | farmer1@test.com            | farmer123    |
| Farmer   | farmer2@test.com            | farmer123    |
| Driver   | driver1@test.com            | driver123    |
| Driver   | driver2@test.com            | driver123    |

## Workflow (Admin)

1. Customers place orders (seed creates 2 tomato orders in Andheri West)
2. Admin � Bulk Demands � Generate bulk demands for delivery date
3. Assign farmers to each bulk demand
4. Farmers prepare and mark loaded
5. Admin � Pickups � Create pickup trip with driver + farms
6. Driver completes pickup � produce at distribution center
7. Admin � Distribution � Split & assign delivery trip
8. Driver delivers to customers
