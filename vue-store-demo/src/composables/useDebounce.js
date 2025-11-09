import { ref, watch } from 'vue'

/**
 * Composable for debouncing a value
 * Demonstrates: Composables, ref, watch with delay
 * Useful for search inputs to avoid excessive API calls
 *
 * @param {Ref} value - The reactive value to debounce
 * @param {number} delay - Delay in milliseconds (default: 500)
 * @returns {Ref} debouncedValue - Debounced reactive value
 */
export function useDebounce(value, delay = 500) {
  const debouncedValue = ref(value.value)

  watch(value, (newValue) => {
    const timer = setTimeout(() => {
      debouncedValue.value = newValue
    }, delay)

    // Cleanup function (like useEffect cleanup)
    return () => {
      clearTimeout(timer)
    }
  })

  return debouncedValue
}
