import { ref, watch } from 'vue'

/**
 * Composable for fetching data from an API
 * Demonstrates: Composables, ref, watch, async operations
 *
 * Vue equivalent of React's custom hooks
 *
 * @param {string} url - The URL to fetch from
 * @returns {object} { data, loading, error, refetch }
 */
export function useFetch(url) {
  const data = ref(null)
  const loading = ref(true)
  const error = ref(null)

  const fetchData = async () => {
    try {
      loading.value = true
      error.value = null

      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      data.value = result
    } catch (err) {
      error.value = err.message
      console.error('Fetch error:', err)
    } finally {
      loading.value = false
    }
  }

  // Watch the URL and refetch when it changes
  // This is Vue's way of handling dependencies
  watch(() => url, fetchData, { immediate: true })

  return { data, loading, error, refetch: fetchData }
}
