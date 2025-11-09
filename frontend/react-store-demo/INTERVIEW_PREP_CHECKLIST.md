# Interview Preparation Checklist

Use this checklist to ensure you understand all the key concepts in this project.

## Core React Concepts

### 1. Component Fundamentals
- [ ] Understand functional components
- [ ] Know how to pass and use props
- [ ] Can explain component composition
- [ ] Understand the component lifecycle

**Files to study:** All components in `src/components/` and `src/pages/`

### 2. State Management - useState
- [ ] Can create state variables with useState
- [ ] Understand when state updates trigger re-renders
- [ ] Know the difference between props and state
- [ ] Can use functional updates: `setState(prev => ...)`

**Files to study:** `Products.jsx`, `ProductDetail.jsx`, `SearchBar.jsx`

**Practice Question:** "What happens when you call setState twice in a row?"

### 3. Side Effects - useEffect
- [ ] Understand when useEffect runs
- [ ] Can properly use the dependency array
- [ ] Know how to cleanup effects
- [ ] Understand common useEffect pitfalls

**Files to study:** `useFetch.js`, `useLocalStorage.js`, `CartContext.jsx`

**Practice Question:** "What's the difference between these dependency arrays: `[]`, `[value]`, and no array?"

### 4. Custom Hooks
- [ ] Can identify when to create a custom hook
- [ ] Understand custom hook naming convention
- [ ] Can extract reusable logic into hooks
- [ ] Know how to return multiple values from hooks

**Files to study:** `src/hooks/useFetch.js`, `src/hooks/useLocalStorage.js`, `src/hooks/useDebounce.js`

**Practice Question:** "Why would you create a custom hook instead of a regular function?"

### 5. Context API
- [ ] Understand the Provider/Consumer pattern
- [ ] Know when to use Context vs props
- [ ] Can implement useContext
- [ ] Understand Context re-render behavior

**Files to study:** `CartContext.jsx`, `Navbar.jsx`, `ProductCard.jsx`

**Practice Question:** "What are the pros and cons of using Context API?"

### 6. useReducer
- [ ] Understand reducer pattern
- [ ] Can implement state, action, reducer
- [ ] Know when to use useReducer vs useState
- [ ] Understand how to dispatch actions

**Files to study:** `CartContext.jsx` (see the cartReducer)

**Practice Question:** "When would you choose useReducer over useState?"

### 7. React Router
- [ ] Can set up BrowserRouter
- [ ] Understand nested routes
- [ ] Know how to use useParams
- [ ] Can implement programmatic navigation with useNavigate
- [ ] Understand Link vs anchor tags

**Files to study:** `App.jsx`, `ProductDetail.jsx`, `Cart.jsx`

**Practice Question:** "What's the difference between BrowserRouter and HashRouter?"

## Advanced Concepts

### 8. Data Fetching
- [ ] Understand async/await in React
- [ ] Can handle loading states
- [ ] Know how to handle errors
- [ ] Understand race conditions

**Files to study:** `useFetch.js`, `Products.jsx`, `Home.jsx`

**Practice Question:** "How would you handle a race condition in data fetching?"

### 9. Performance Optimization
- [ ] Understand debouncing and when to use it
- [ ] Know about localStorage for persistence
- [ ] Can identify performance bottlenecks

**Files to study:** `useDebounce.js`, `SearchBar.jsx`, `useLocalStorage.js`

**Practice Question:** "Why do we debounce search inputs?"

### 10. Controlled Components
- [ ] Understand controlled vs uncontrolled components
- [ ] Can implement form inputs with state
- [ ] Know how to handle form submissions

**Files to study:** `SearchBar.jsx`, `Products.jsx` (filter inputs), `ProductDetail.jsx` (quantity selector)

**Practice Question:** "What makes a component 'controlled'?"

## JavaScript Fundamentals

### 11. Modern JavaScript
- [ ] Comfortable with arrow functions
- [ ] Understand destructuring
- [ ] Can use spread operator
- [ ] Know array methods (map, filter, reduce)
- [ ] Understand template literals
- [ ] Comfortable with optional chaining

**Files to study:** All files (these concepts are used throughout)

### 12. Async JavaScript
- [ ] Understand Promises
- [ ] Can use async/await
- [ ] Know how to handle errors in async code
- [ ] Understand Promise.all, Promise.race

**Files to study:** `useFetch.js`, `ProductsController.cs` (API side)

## Common Interview Questions

### Beginner Level
- [ ] What is React?
- [ ] What is JSX?
- [ ] What are components?
- [ ] What is the virtual DOM?
- [ ] Props vs State?

### Intermediate Level
- [ ] Explain the component lifecycle
- [ ] What are React hooks?
- [ ] When would you use useEffect?
- [ ] What is prop drilling and how do you solve it?
- [ ] How do you handle forms in React?
- [ ] What are controlled components?
- [ ] Explain keys in lists

### Advanced Level
- [ ] How does React's reconciliation work?
- [ ] When would you use useReducer?
- [ ] How do you optimize React performance?
- [ ] Explain React's rendering behavior
- [ ] What are higher-order components?
- [ ] What is code splitting?

## Coding Challenges

Practice implementing these features:

### Challenge 1: Add Sorting
Add a sort dropdown to the Products page (by price, rating, name)
- **Concepts:** State, array methods, controlled components

### Challenge 2: Implement Wishlist
Create a wishlist feature similar to the cart
- **Concepts:** Context API, useReducer, localStorage

### Challenge 3: Add Pagination
Limit products to 6 per page with pagination controls
- **Concepts:** State, derived state, array slicing

### Challenge 4: Add Loading Skeleton
Replace spinner with skeleton loading UI
- **Concepts:** Conditional rendering, CSS

### Challenge 5: Implement Search History
Save and display recent searches
- **Concepts:** localStorage, array manipulation

## Study Plan

### Day 1-2: Components and Props
- Study all components
- Understand component composition
- Practice passing props

### Day 3-4: State and Hooks
- Deep dive into useState
- Study useEffect in detail
- Understand hook rules

### Day 5-6: Custom Hooks
- Study all custom hooks
- Try creating your own
- Understand hook composition

### Day 7-8: Context and Routing
- Understand CartContext implementation
- Study React Router setup
- Practice navigation

### Day 9-10: Integration
- Trace data flow through the app
- Practice explaining concepts
- Do mock interviews

## Pre-Interview Checklist

Before your interview:

- [ ] Can explain every hook used in this project
- [ ] Understand the data flow from API to UI
- [ ] Can explain when to use each state management approach
- [ ] Comfortable with all JavaScript features used
- [ ] Can identify and fix common bugs
- [ ] Practiced explaining code out loud
- [ ] Reviewed common interview questions
- [ ] Can implement a feature from scratch

## Code Reading Exercise

Pick a feature and trace its complete flow:

Example: "Add to Cart" feature
1. User clicks button in `ProductCard.jsx`
2. Calls `addToCart()` from `useCart()` hook
3. Hook gets function from `CartContext.jsx`
4. Dispatches action to `cartReducer`
5. Reducer updates state
6. Context notifies all consumers
7. `Navbar.jsx` shows updated cart count
8. State saved to localStorage via useEffect

Practice this with:
- [ ] Search products
- [ ] Filter by category
- [ ] View product details
- [ ] Update cart quantity
- [ ] Clear cart

## Resources

### Must Read
- [React Docs - Describing the UI](https://react.dev/learn/describing-the-ui)
- [React Docs - Adding Interactivity](https://react.dev/learn/adding-interactivity)
- [React Docs - Managing State](https://react.dev/learn/managing-state)
- [React Docs - Escape Hatches](https://react.dev/learn/escape-hatches)

### Practice
- [React Interview Questions](https://github.com/sudheerj/reactjs-interview-questions)
- [Frontend Interview Handbook](https://www.frontendinterviewhandbook.com/)

### Videos
- [React Official Tutorial](https://react.dev/learn/tutorial-tic-tac-toe)
- Search YouTube for "React Hooks explained"
- Search for "React interview questions"

## Final Tips

1. **Understand, don't memorize** - Understand why code works, not just how
2. **Practice explaining** - Explain concepts out loud to yourself
3. **Build something** - Modify this project or build your own
4. **Review regularly** - Revisit concepts every few days
5. **Ask "why"** - Always question why something is done a certain way
6. **Debug intentionally** - Break things to understand them better
7. **Read code** - Read this project's code multiple times
8. **Write code** - Implement the challenges listed above

Good luck with your interview!
