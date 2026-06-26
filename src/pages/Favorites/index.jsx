import { useState, useEffect } from 'react';
import PropertyCard from '../../components/PropertyCard';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // Load favorites from localStorage
    const saved = localStorage.getItem('favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  if (favorites.length === 0) {
    return (
      <div>
        {/* Header */}
        <div className="bg-gradient-to-r from-green-700 to-emerald-700 text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-bold">❤️ Saved Properties</h1>
            <p className="text-lg font-light mt-2">You haven't saved any properties yet</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">💔</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">No Saved Properties</h2>
          <p className="text-gray-600 mb-8 text-lg">Start exploring and save your favorite properties!</p>
          <a href="/listings" className="inline-block px-8 py-4 bg-gradient-to-r from-green-700 to-emerald-700 text-white rounded-lg font-bold hover:shadow-lg transition-all">
            Browse Properties →
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-emerald-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold">❤️ Saved Properties</h1>
          <p className="text-lg font-light mt-2">{favorites.length} properties saved</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {favorites.map(property => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      </div>
    </div>
  );
}
