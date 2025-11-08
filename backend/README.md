# Backend (Express + MongoDB)
## Setup
1. Copy `.env.example` to `.env` and set `MONGO_URI` (or use local MongoDB default).
2. Install dependencies: `npm install`
3. Start server: `npm start` (or `npm run dev` if you installed nodemon)
4. Server will run on port from `.env` or 5000.

## API Endpoints
- GET  /api/products
- GET  /api/cart?userId=demo-user
- POST /api/cart
- DELETE /api/cart/:id
- POST /api/cart/checkout
