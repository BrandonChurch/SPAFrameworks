🔹 Custom Hooks
- Encapsulate reusable logic (e.g., fetching data)
- Use useEffect for lifecycle triggers and useState for DOM sync
- Dependency arrays control when effects re-run — avoid infinite loops by being precise

🔹 useEffect Lifecycle
- Runs after render
- With no dependencies: runs after every render
- With []: runs once on mount
- With [dep]: runs when dep changes
- Setting state inside useEffect is safe — React won’t loop unless that state is a dependency
- Cleanup function (return => {}) is a lifecycle hook, not true return — this runs before the next effect or on unmount

🔁 Debouncing
• 	A debouncer delays execution with setTimeout until a pause in events (e.g., typing)
• 	Sets a timer and clears it on rapid changes
• 	If state changes again before the timeout, the cleanup function calls and cancels the debounce update

🔹 Routing with React Router
- <Route> matches paths and renders components
- <Link> navigates declaratively
- useNavigate() navigates programmatically (e.g., after logic)
- useParams() extracts dynamic route segments like :id
- path="*" acts as a catch-all for 404s

🔹 State Management
- useReducer centralizes complex state logic
- Context shares state globally without prop drilling
- useReducer + Context = scalable, DRY, predictable state transitions
- Components “subscribe” by reading from Context — React re-renders them when context changes
