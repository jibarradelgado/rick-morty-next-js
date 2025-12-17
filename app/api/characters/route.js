import { fetchCharacters } from '@/lib/api';

/**
 * API Route Handler for Characters
 * 
 * This Next.js API route acts as a proxy to the Rick and Morty API.
 * It provides server-side data fetching with proper error handling.
 * 
 * GET /api/characters?limit=10
 */
export async function GET(request) {
  try {
    // Extract query parameters
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '10', 10);

    // Validate limit parameter
    if (isNaN(limit) || limit < 1 || limit > 20) {
      return Response.json(
        { error: 'Limit must be between 1 and 20' },
        { status: 400 }
      );
    }

    // Fetch characters from the API
    const characters = await fetchCharacters(limit);

    // Return successful response
    return Response.json(characters, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        // Add CORS headers if needed
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    // Log error for server-side debugging
    console.error('API route error:', error);

    // Return error response
    return Response.json(
      {
        error: error.message || 'Internal server error',
        message: 'Failed to fetch characters',
      },
      { status: 500 }
    );
  }
}

