# Quick Start Guide

## Prerequisites
- Node.js 16+ installed
- npm installed

## One-Time Setup

### 1. Backend Setup
\`\`\`bash
# From project root
npm install
\`\`\`

### 2. Frontend Setup
\`\`\`bash
cd frontend
npm install
cd ..
\`\`\`

## Development Mode

### Terminal 1 - Start Backend
\`\`\`bash
npm start
# Server will run on http://localhost:5000
\`\`\`

### Terminal 2 - Start Frontend
\`\`\`bash
cd frontend
npm run dev
# Frontend will run on http://localhost:3000
\`\`\`

Open http://localhost:3000 in your browser.

## API Testing

You can test API endpoints using curl or Postman:

### Get Products
\`\`\`bash
curl http://localhost:5000/api/products
\`\`\`

### Add to Cart
\`\`\`bash
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "qty": 2}'
\`\`\`

### Get Cart
\`\`\`bash
curl http://localhost:5000/api/cart
\`\`\`

### Checkout
\`\`\`bash
curl -X POST http://localhost:5000/api/checkout \
  -H "Content-Type: application/json" \
  -d '{
    "cartItems": [{"productId": 1, "qty": 2}],
    "customerName": "John Doe",
    "customerEmail": "john@example.com"
  }'
\`\`\`

## Build for Production

### Frontend Build
\`\`\`bash
cd frontend
npm run build
# Creates dist/ folder with optimized build
\`\`\`

### Backend Production
\`\`\`bash
npm start
# (production flag can be set via NODE_ENV=production)
\`\`\`

## Troubleshooting

**Port 5000/3000 already in use?**
- Change port in .env (backend) or vite.config.js (frontend)

**CORS errors?**
- Backend CORS is enabled for all origins in development
- Update in server.js if needed

**API not connecting?**
- Make sure backend is running first
- Check API_BASE_URL in App.jsx matches your backend URL
