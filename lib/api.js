/**
 * API Service for Rick and Morty API
 * 
 * This module handles all API interactions with the Rick and Morty API.
 * It provides a clean abstraction layer for fetching character data.
 */

const API_BASE_URL = 'https://rickandmortyapi.com/api';

/**
 * Fetches characters from the Rick and Morty API
 * @param {number} limit - Number of characters to fetch (default: 10)
 * @returns {Promise<Array>} Array of character objects
 * @throws {Error} If the API request fails
 */
export async function fetchCharacters(limit = 10) {
  try {
    // Fetch characters from the API
    // The API returns paginated results, so we fetch the first page
    const response = await fetch(`${API_BASE_URL}/character?page=1`, {
      // Add cache control for better performance in production
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Extract the first N characters from the results
    const characters = data.results || [];
    
    // Return only the requested number of characters
    return characters.slice(0, limit);
  } catch (error) {
    // Log error for debugging (in production, use proper logging service)
    console.error('Error fetching characters:', error);
    
    // Re-throw with a user-friendly message
    throw new Error(
      error.message || 'Failed to fetch characters. Please try again later.'
    );
  }
}

/**
 * Fetches a single character by ID
 * @param {number} id - Character ID
 * @returns {Promise<Object>} Character object
 */
export async function fetchCharacterById(id) {
  try {
    const response = await fetch(`${API_BASE_URL}/character/${id}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error fetching character ${id}:`, error);
    throw new Error(
      error.message || `Failed to fetch character ${id}. Please try again later.`
    );
  }
}

