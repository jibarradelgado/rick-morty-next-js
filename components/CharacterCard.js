import Image from 'next/image';

/**
 * CharacterCard Component
 * 
 * Displays a single character card with their information.
 * This component is reusable and follows React best practices.
 * 
 * @param {Object} character - Character object from the API
 * @param {string} character.name - Character name
 * @param {string} character.status - Character status (Alive, Dead, unknown)
 * @param {string} character.species - Character species
 * @param {string} character.image - Character image URL
 * @param {string} character.location.name - Character location
 */
export default function CharacterCard({ character }) {
  const { name, status, species, image, location } = character;

  // Determine status color for visual indication
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'alive':
        return 'bg-green-500';
      case 'dead':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="group relative overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:shadow-xl dark:bg-zinc-900">
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      
      <div className="p-4">
        <div className="mb-2 flex items-center gap-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {name}
          </h3>
          <span
            className={`h-3 w-3 rounded-full ${getStatusColor(status)}`}
            aria-label={`Status: ${status}`}
            title={status}
          />
        </div>
        
        <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
          <p>
            <span className="font-medium">Species:</span> {species}
          </p>
          <p>
            <span className="font-medium">Status:</span> {status}
          </p>
          <p className="truncate">
            <span className="font-medium">Location:</span> {location?.name || 'Unknown'}
          </p>
        </div>
      </div>
    </div>
  );
}

