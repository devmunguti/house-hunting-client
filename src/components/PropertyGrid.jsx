import { useState, useEffect } from 'react';
import { propertyService } from '../services/api';
import PropertyCard from './PropertyCard';

export default function PropertyGrid({ filters = {} }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const response = await propertyService.getAllProperties({
          page,
          limit: 10,
          ...filters
        });
        setProperties(response.data.properties);
        setTotal(response.data.total);
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [page, filters]);

  if (loading) return <div className="text-center py-12"><div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div></div>;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {properties.map(property => (
          <PropertyCard key={property._id} property={property} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 py-8">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-6 py-3 bg-gradient-to-r from-gray-300 to-gray-400 text-white rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
        >
          ← Previous
        </button>
        <div className="px-6 py-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200 font-bold text-gray-900">
          Page <span className="text-green-700">{page}</span> of <span className="text-green-700">{Math.ceil(total / 10)}</span>
        </div>
        <button
          onClick={() => setPage(p => p + 1)}
          disabled={page >= Math.ceil(total / 10)}
          className="px-6 py-3 bg-gradient-to-r from-green-700 to-emerald-700 text-white rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
