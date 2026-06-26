import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function PropertyCard({ property }) {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <Link to={`/properties/${property._id}`}>
      <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
        {/* Image Container */}
        <div className="w-full h-56 bg-gray-200 overflow-hidden relative">
          {property.image ? (
            <img src={property.image} alt={property.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400">
              <span className="text-gray-600 font-medium">No Image</span>
            </div>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsSaved(!isSaved);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full transition-all ${isSaved ? 'bg-red-500' : 'bg-white hover:bg-red-500'} shadow-lg`}
          >
            <span className={isSaved ? 'text-white' : 'text-red-500'}>❤️</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-bold text-lg text-gray-900 truncate mb-1 group-hover:text-green-700 transition-colors">{property.title}</h3>
          <p className="text-green-700 text-2xl font-bold mb-3">KES {property.price.toLocaleString()}<span className="text-sm text-gray-500">/mo</span></p>
          
          <div className="space-y-2 mb-4">
            <p className="text-gray-600 text-sm font-medium">🛏️ {property.bedrooms} bed • 🚿 {property.bathrooms} bath</p>
            <p className="text-gray-500 text-sm">📍 {property.location}, {property.county}</p>
          </div>

          <div className="pt-3 border-t border-gray-200">
            <p className="text-xs text-gray-400">Listed by <span className="font-semibold text-gray-700">{property.owner.name}</span></p>
          </div>
        </div>
      </div>
    </Link>
  );
}
