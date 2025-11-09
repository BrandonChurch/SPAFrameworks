import { useState, useEffect } from 'react';

/**
 * Custom hook for fetching data from an API
 * Demonstrates: Custom Hooks, useState, useEffect, Error Handling
 *
 * @param {string} url - The URL to fetch data from
 * @param {object} options - Fetch options (optional)
 * @returns {object} { data, loading, error, refetch }
 */
export const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]); // Re-fetch when URL changes

  // Return refetch function to manually trigger a re-fetch
  return { data, loading, error, refetch: fetchData };
};
