# Mock E-Commerce Cart — Full Stack (Node.js + MongoDB + React + Tailwind v4)
## Overview
Full stack mock e-commerce cart with:
- Products listing (GET /api/products)
- Add to cart (POST /api/cart)
- Remove from cart (DELETE /api/cart/:id)
- View cart (GET /api/cart)
- Checkout (POST /api/cart/checkout)
## Run locally
1. Start MongoDB (local `mongod` or Atlas)
2. Backend:
   cd backend
   cp .env.example .env
   # edit .env MONGO_URI if needed
   npm install
   npm start
3. Frontend:
   cd frontend
   npm install
   npm run dev
## Notes
- Paste your MongoDB connection string in backend/.env
