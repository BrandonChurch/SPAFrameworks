import { ref, watch } from 'vue'

/**
 * Composable for persisting state in localStorage
 * Demonstrates: Composables, ref, watch, localStorage API
 *
 * @param {string} key - The localStorage key
 * @param {any} initialValue - Initial value if key doesn't exist
 * @returns {Ref} storedValue - Reactive reference to the stored value
 */
export function useLocalStorage(key, initialValue) {
  // Get initial value from localStorage or use initialValue
  const storedValue = ref(initialValue)

  try {
    const item = window.localStorage.getItem(key)
    if (item) {
      storedValue.value = JSON.parse(item)
    }
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error)
  }

  // Watch for changes and update localStorage
  // This is Vue's equivalent of useEffect with dependencies
  watch(
    storedValue,
    (newValue) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(newValue))
      } catch (error) {
        console.error(`Error saving ${key} to localStorage:`, error)
      }
    },
    { deep: true } // Deep watch for objects/arrays
  )

  return storedValue
}
