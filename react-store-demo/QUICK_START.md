# Quick Start Guide

Get the React Store Demo up and running in 5 minutes!

## Prerequisites
- Node.js (v18+)
- .NET 8 SDK
- Terminal/Command Prompt

## Step 1: Start the Backend API

Open a terminal and run:

```bash
cd react-store-demo/backend/StoreAPI
dotnet restore
dotnet run
```

You should see:
```
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: http://localhost:5000
```

**Test it:** Open `http://localhost:5000/api/products` in your browser. You should see JSON data.

## Step 2: Start the Frontend

Open a NEW terminal (keep the backend running) and run:

```bash
cd react-store-demo/frontend
npm install
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
```

**Test it:** Open `http://localhost:3000` in your browser. You should see the React Store home page.

## Step 3: Explore the App

1. Browse products on the Products page
2. Click on a product to see details
3. Add items to your cart
4. View your cart

## Troubleshooting

### Backend won't start
- Make sure .NET 8 SDK is installed: `dotnet --version`
- Check if port 5000 is already in use
- Try: `dotnet clean` then `dotnet run`

### Frontend won't start
- Make sure Node.js is installed: `node --version`
- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Check if port 3000 is already in use

### "Failed to fetch" error in browser
- Make sure the backend is running on port 5000
- Check browser console for CORS errors
- Verify API URL in frontend code is `http://localhost:5000`

## Next Steps

Read the full [README.md](./README.md) for:
- Detailed learning objectives
- Code explanations
- Interview preparation tips
- Project structure overview

Happy learning!
