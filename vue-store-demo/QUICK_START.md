# Quick Start Guide - Vue Store Demo

Get the Vue Store Demo up and running in 5 minutes!

## Prerequisites
- Node.js (v18+)
- .NET 8 SDK (for backend API)
- Terminal/Command Prompt

## Step 1: Start the Backend API

The Vue app uses the same backend as the React demo.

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

## Step 2: Start the Vue Frontend

Open a NEW terminal (keep the backend running) and run:

```bash
cd vue-store-demo
npm install
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3001/
```

**Test it:** Open `http://localhost:3001` in your browser. You should see the Vue Store home page.

## Step 3: Explore the App

1. Browse products on the Products page
2. Click on a product to see details
3. Add items to your cart
4. View your cart

## Key Differences from React Version

If you've used the React version:

1. **Port:** Vue runs on port 3001 (React uses 3000)
2. **File Extension:** `.vue` files instead of `.jsx`
3. **Template Syntax:** HTML-like templates instead of JSX
4. **State:** `ref()` and `reactive()` instead of `useState()`
5. **State Management:** Pinia instead of Context API

## Troubleshooting

### Backend won't start
- See the React demo's QUICK_START.md
- Make sure .NET 8 SDK is installed: `dotnet --version`

### Frontend won't start
- Make sure Node.js is installed: `node --version`
- Delete `node_modules` and run `npm install` again
- Check if port 3001 is already in use

### "Failed to fetch" error in browser
- Make sure the backend is running on port 5000
- Check browser console for CORS errors
- Verify API URL in code is `http://localhost:5000`

### Vite errors
- Clear Vite cache: Delete `node_modules/.vite` directory
- Restart dev server

## Next Steps

Read the full [README.md](./README.md) for:
- Detailed Vue 3 concepts
- Composition API explanations
- Code walkthroughs
- Interview preparation tips
- Vue vs React comparison

Happy learning!
