import CharactersList from '@/components/CharactersList';

/**
 * Home Page Component
 * 
 * Main page that displays the first 10 characters from the Rick and Morty API.
 * This follows Next.js App Router best practices with server components.
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header Section */}
        <header className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">
            Rick and Morty Characters
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Explore the first 10 characters from the multiverse
          </p>
        </header>

        {/* Characters List */}
        <CharactersList limit={10} />
      </main>
    </div>
  );
}
