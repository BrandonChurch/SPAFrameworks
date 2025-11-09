# React Store Demo - Interview Preparation Project

A comprehensive e-commerce application built with React and .NET Core, designed to demonstrate key React concepts for intermediate-level interviews.

## Table of Contents
- [Learning Objectives](#learning-objectives)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Key React Concepts Demonstrated](#key-react-concepts-demonstrated)
- [Interview Topics Covered](#interview-topics-covered)
- [Code Examples and Explanations](#code-examples-and-explanations)

---

## Learning Objectives

By studying and understanding this project, you will be able to:

1. **State Management**
   - Use `useState` for local component state
   - Use `useReducer` for complex state logic
   - Implement Context API for global state
   - Understand when to use each state management approach

2. **React Hooks**
   - Master built-in hooks: `useState`, `useEffect`, `useContext`, `useReducer`
   - Create custom hooks for reusable logic
   - Understand hook dependencies and cleanup functions

3. **Routing**
   - Set up React Router with BrowserRouter
   - Create nested routes with layouts
   - Use route parameters (`useParams`)
   - Programmatic navigation (`useNavigate`)
   - Handle 404 pages

4. **Data Fetching**
   - Fetch data from REST APIs
   - Handle loading and error states
   - Implement custom `useFetch` hook
   - Understand async operations in React

5. **Component Patterns**
   - Create reusable, composable components
   - Pass props and handle callbacks
   - Implement controlled components
   - Use component composition effectively

6. **Performance Optimization**
   - Debounce user input to reduce API calls
   - Understand when to optimize (and when not to)
   - Use localStorage for data persistence

7. **Modern JavaScript**
   - ES6+ features (arrow functions, destructuring, spread operator)
   - Array methods (map, filter, reduce)
   - Template literals and optional chaining
   - Async/await for promises

---

## Tech Stack

### Frontend
- **React 18** - UI library
- **React Router 6** - Client-side routing
- **Vite** - Build tool and dev server
- **CSS3** - Styling (no framework, to demonstrate CSS skills)

### Backend
- **.NET 8 Core** - REST API
- **ASP.NET Core Web API** - Framework
- **Swagger** - API documentation

---

## Project Structure

```
react-store-demo/
├── backend/
│   └── StoreAPI/
│       ├── Controllers/
│       │   ├── ProductsController.cs    # Product endpoints with filtering
│       │   └── CategoriesController.cs  # Category endpoints
│       ├── Models/
│       │   └── Product.cs               # Data models
│       ├── Program.cs                   # App configuration & CORS
│       └── StoreAPI.csproj
│
└── frontend/
    └── src/
        ├── components/
        │   ├── Layout.jsx               # App layout wrapper
        │   ├── Navbar.jsx               # Navigation with cart badge
        │   ├── Footer.jsx               # Footer component
        │   ├── ProductCard.jsx          # Reusable product card
        │   └── SearchBar.jsx            # Search with debouncing
        │
        ├── pages/
        │   ├── Home.jsx                 # Home page
        │   ├── Products.jsx             # Product listing with filters
        │   ├── ProductDetail.jsx        # Single product view
        │   ├── Cart.jsx                 # Shopping cart
        │   └── NotFound.jsx             # 404 page
        │
        ├── context/
        │   └── CartContext.jsx          # Global cart state (Context API)
        │
        ├── hooks/
        │   ├── useFetch.js              # Custom hook for API calls
        │   ├── useLocalStorage.js       # Persist state to localStorage
        │   └── useDebounce.js           # Debounce values (e.g., search)
        │
        ├── App.jsx                      # Root component with routes
        ├── main.jsx                     # App entry point
        └── index.css                    # Global styles
```

---

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- .NET 8 SDK
- A code editor (VS Code recommended)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd react-store-demo/backend/StoreAPI
   ```

2. Restore dependencies and run:
   ```bash
   dotnet restore
   dotnet run
   ```

3. The API will start at `http://localhost:5000`
4. Access Swagger documentation at `http://localhost:5000/swagger`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd react-store-demo/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. The app will open at `http://localhost:3000`

### Verify Setup
- Backend health: Visit `http://localhost:5000/api/products` (should return JSON)
- Frontend: Visit `http://localhost:3000` (should show the home page)

---

## Key React Concepts Demonstrated

### 1. State Management with useState

**Location:** Multiple components

```javascript
// Local state for form inputs
const [searchTerm, setSearchTerm] = useState('');

// State for component data
const [quantity, setQuantity] = useState(1);
```

**Interview Points:**
- `useState` is for local component state
- Returns array with [value, setter function]
- State updates trigger re-renders
- Functional updates: `setState(prev => prev + 1)`

### 2. Side Effects with useEffect

**Location:** `src/hooks/useFetch.js`

```javascript
useEffect(() => {
  fetchData();
}, [url]); // Dependency array - re-run when URL changes
```

**Interview Points:**
- useEffect runs after render
- Dependency array controls when effect runs
- Empty array `[]` = run once on mount
- Return cleanup function to prevent memory leaks
- Common uses: data fetching, subscriptions, DOM manipulation

### 3. Custom Hooks

**Location:** `src/hooks/useFetch.js`, `src/hooks/useLocalStorage.js`, `src/hooks/useDebounce.js`

```javascript
// Reusable data fetching logic
const { data, loading, error, refetch } = useFetch(url);

// Persist state to localStorage
const [cart, setCart] = useLocalStorage('cart', []);

// Debounce search input
const debouncedSearch = useDebounce(searchTerm, 500);
```

**Interview Points:**
- Extract reusable logic into custom hooks
- Must start with "use" prefix
- Can use other hooks inside
- Returns whatever you want (values, functions, objects)
- Promotes DRY principle

### 4. Context API for Global State

**Location:** `src/context/CartContext.jsx`

```javascript
// Create context
const CartContext = createContext();

// Provider component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  // ... provide value to children
};

// Consumer hook
export const useCart = () => {
  const context = useContext(CartContext);
  return context;
};
```

**Interview Points:**
- Context avoids prop drilling
- Provider/Consumer pattern
- useContext hook for consuming context
- Good for truly global state (theme, auth, cart)
- Don't overuse - local state is often better

### 5. useReducer for Complex State

**Location:** `src/context/CartContext.jsx`

```javascript
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      // Complex state update logic
      return { ...state, items: [...state.items, action.payload] };
    default:
      return state;
  }
};

const [state, dispatch] = useReducer(cartReducer, initialState);
```

**Interview Points:**
- useReducer for complex state logic
- Similar to Redux pattern (state, action, reducer)
- Predictable state updates
- Easier to test than useState with complex logic
- Use when next state depends on previous state

### 6. React Router

**Location:** `src/App.jsx`

```javascript
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="products" element={<Products />} />
      <Route path="products/:id" element={<ProductDetail />} />
    </Route>
  </Routes>
</BrowserRouter>
```

**Interview Points:**
- BrowserRouter uses HTML5 history API
- Route params with `:id`
- Nested routes with `<Outlet />`
- useParams() to access route parameters
- useNavigate() for programmatic navigation
- Link component for declarative navigation

### 7. Controlled Components

**Location:** `src/pages/Products.jsx`, `src/components/SearchBar.jsx`

```javascript
<input
  type="text"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
```

**Interview Points:**
- React controls the form value
- Single source of truth
- Value stored in state
- onChange updates state
- vs. Uncontrolled (using refs)

### 8. Conditional Rendering

**Location:** Throughout the app

```javascript
// Using && operator
{loading && <div className="spinner"></div>}

// Using ternary
{items.length > 0 ? <CartItems /> : <EmptyCart />}

// Early return
if (error) return <ErrorMessage />;
```

**Interview Points:**
- Multiple patterns: &&, ternary, early return
- Choose based on readability
- Short-circuit evaluation with &&
- JSX doesn't render null, undefined, false

### 9. Lists and Keys

**Location:** `src/pages/Products.jsx`, `src/pages/Cart.jsx`

```javascript
{products.map(product => (
  <ProductCard key={product.id} product={product} />
))}
```

**Interview Points:**
- Always provide unique key prop
- Keys help React identify changes
- Don't use index as key (unless list is static)
- Keys must be unique among siblings

### 10. Event Handling

**Location:** Multiple components

```javascript
const handleAddToCart = (e) => {
  e.preventDefault(); // Prevent default behavior
  addToCart(product);
};

<button onClick={handleAddToCart}>Add to Cart</button>
```

**Interview Points:**
- Event handlers in React are camelCase
- Synthetic events (cross-browser wrapper)
- e.preventDefault() and e.stopPropagation()
- Passing arguments: use arrow function or bind

---

## Interview Topics Covered

### Common Interview Questions This Project Helps You Answer:

1. **What is the difference between props and state?**
   - See: `ProductCard.jsx` (props) vs `Products.jsx` (state)

2. **When would you use useEffect?**
   - See: `useFetch.js` (data fetching), `useLocalStorage.js` (side effects)

3. **How do you handle forms in React?**
   - See: `SearchBar.jsx`, `ProductDetail.jsx` (controlled components)

4. **What is prop drilling and how do you avoid it?**
   - See: `CartContext.jsx` (Context API solution)

5. **How do you optimize performance in React?**
   - See: `useDebounce.js` (debouncing), localStorage caching

6. **What are custom hooks and when would you create one?**
   - See: All files in `src/hooks/`

7. **How do you handle async operations in React?**
   - See: `useFetch.js` (loading states, error handling)

8. **What is the virtual DOM?**
   - Understanding React's reconciliation process (explain using examples)

9. **What are React Router's key features?**
   - See: `App.jsx` for routing setup, various pages for navigation

10. **How do you manage global state?**
    - See: `CartContext.jsx` (Context + useReducer pattern)

---

## API Endpoints

### Products
- `GET /api/products` - Get all products
  - Query params: `category`, `search`, `minPrice`, `maxPrice`
- `GET /api/products/{id}` - Get single product

### Categories
- `GET /api/categories` - Get all categories

---

## Additional Features to Explore

Want to enhance this project for learning? Try adding:

1. **Pagination** - Limit products per page
2. **Sorting** - Sort by price, rating, name
3. **Wishlist** - Another context for saved items
4. **Authentication** - Protected routes, JWT tokens
5. **Form Validation** - Add checkout form with validation
6. **Error Boundaries** - Catch and handle errors gracefully
7. **React.memo** - Optimize re-renders
8. **useCallback/useMemo** - Memoization examples
9. **Testing** - Jest and React Testing Library
10. **TypeScript** - Add type safety

---

## Common Pitfalls and Solutions

### 1. Infinite useEffect Loops
```javascript
// ❌ Bad - missing dependency
useEffect(() => {
  setCount(count + 1);
}); // Runs on every render!

// ✅ Good - proper dependencies
useEffect(() => {
  setCount(count + 1);
}, []); // Runs once
```

### 2. Stale Closures
```javascript
// ❌ Bad - stale count value
useEffect(() => {
  const timer = setInterval(() => {
    setCount(count + 1); // count is stale
  }, 1000);
}, []);

// ✅ Good - functional update
useEffect(() => {
  const timer = setInterval(() => {
    setCount(prev => prev + 1); // Always current
  }, 1000);
  return () => clearInterval(timer);
}, []);
```

### 3. Not Cleaning Up Effects
```javascript
// ❌ Bad - memory leak
useEffect(() => {
  const subscription = subscribe();
}); // No cleanup!

// ✅ Good - cleanup function
useEffect(() => {
  const subscription = subscribe();
  return () => subscription.unsubscribe();
}, []);
```

---

## Study Path

### Week 1: Basics
1. Study `useState` and `useEffect` in simple components
2. Understand props flow and component composition
3. Practice with `SearchBar.jsx` and `ProductCard.jsx`

### Week 2: Advanced Hooks
1. Study custom hooks implementation
2. Understand `useReducer` pattern in `CartContext.jsx`
3. Learn debouncing with `useDebounce.js`

### Week 3: Routing and State Management
1. Study React Router setup in `App.jsx`
2. Understand Context API in `CartContext.jsx`
3. Practice navigating between pages

### Week 4: Integration
1. Study how everything connects
2. Trace data flow from API to UI
3. Practice explaining each concept

---

## Resources for Further Learning

- [React Official Docs](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [JavaScript.info](https://javascript.info/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## License

This project is for educational purposes. Feel free to use it for learning and interview preparation.

---

## Questions to Ask Yourself

After studying this project, you should be able to answer:

1. Why did we use Context API instead of prop drilling?
2. When would you choose `useState` vs `useReducer`?
3. What happens if you forget to add a dependency to useEffect?
4. How does the useFetch hook handle race conditions?
5. Why do we debounce the search input?
6. What are the benefits of custom hooks?
7. How does React Router handle nested routes?
8. Why do we need keys when rendering lists?
9. What is the purpose of the cleanup function in useEffect?
10. How would you add authentication to this app?

Good luck with your interview preparation!
