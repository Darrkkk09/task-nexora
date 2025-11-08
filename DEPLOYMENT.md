# GitHub & Vercel Deployment Guide

## GitHub Setup

### 1. Create GitHub Repository
- Go to github.com and create a new repository
- Name: `vibe-commerce`
- Make it public

### 2. Push to GitHub
\`\`\`bash
# From project root
git init
git add .
git commit -m "Initial commit: Vibe Commerce e-commerce app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vibe-commerce.git
git push -u origin main
\`\`\`

## Vercel Deployment

### Backend on Vercel

1. Create `vercel.json` in root:
\`\`\`json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ]
}
\`\`\`

2. Deploy:
\`\`\`bash
npm i -g vercel
vercel
\`\`\`

3. Backend URL will be provided (e.g., `https://vibe-commerce-api.vercel.app`)

### Frontend on Vercel

1. Update `frontend/src/App.jsx` API_BASE_URL:
\`\`\`javascript
const API_BASE_URL = 'https://vibe-commerce-api.vercel.app/api';
\`\`\`

2. Deploy frontend:
\`\`\`bash
cd frontend
vercel
\`\`\`

## Environment Variables

### Backend (.env)
\`\`\`
PORT=5000
\`\`\`

### Frontend (if using Vite)
Add to `frontend/.env`:
\`\`\`
VITE_API_BASE_URL=https://vibe-commerce-api.vercel.app/api
\`\`\`

## MongoDB Integration (Optional)

When ready to integrate MongoDB:

1. Install mongoose:
\`\`\`bash
npm install mongoose
\`\`\`

2. Update server.js to connect to MongoDB
3. Replace in-memory arrays with Mongoose models
4. Update .env with MONGODB_URI

## Notes

- Backend must be deployed before frontend
- Frontend needs backend URL for API calls
- Both are independently deployable
- GitHub holds source code, Vercel hosts the app

---

**Your app is now live! 🚀**
