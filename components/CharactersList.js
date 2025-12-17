'use client';

import { useState, useEffect } from 'react';
import CharacterCard from './CharacterCard';

/**
 * CharactersList Component
 * 
 * Fetches and displays a list of characters from the Rick and Morty API.
 * Includes proper loading and error states for a production-ready experience.
 */
export default function CharactersList({ limit = 10 }) {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    /**
     * Fetches characters from the API
     * This is done client-side to demonstrate proper React patterns
     */
    async function loadCharacters() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`/api/characters?limit=${limit}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`);
        }

        const data = await response.json();
        setCharacters(data);
      } catch (err) {
        setError(err.message || 'Failed to load characters');
        console.error('Error loading characters:', err);
      } finally {
        setLoading(false);
      }
    }

    loadCharacters();
  }, [limit]);

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
          <p className="text-gray-600 dark:text-gray-400">Loading characters...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="rounded-lg bg-red-50 p-6 text-center dark:bg-red-900/20">
        <h3 className="mb-2 text-lg font-semibold text-red-800 dark:text-red-400">
          Error Loading Characters
        </h3>
        <p className="text-red-600 dark:text-red-300">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-md bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    );
  }

  // Empty state
  if (characters.length === 0) {
    return (
      <div className="rounded-lg bg-gray-50 p-6 text-center dark:bg-gray-800">
        <p className="text-gray-600 dark:text-gray-400">No characters found.</p>
      </div>
    );
  }

  // Success state - render character grid
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
}

