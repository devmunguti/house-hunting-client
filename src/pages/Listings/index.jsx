import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyGrid from '../../components/PropertyGrid';

export default function Listings() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    county: searchParams.get('county') || '',
    priceMin: searchParams.get('priceMin') || '',
    priceMax: searchParams.get('priceMax') || '',
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-emerald-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-2">Property Listings</h1>
          <p className="text-xl font-light">Browse available properties near campus</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">🔍 Filters</h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">County</label>
                  <input
                    type="text"
                    value={filters.county}
                    onChange={(e) => setFilters({...filters, county: e.target.value})}
                    placeholder="e.g., Nairobi"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none transition-colors bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">💰 Min Price</label>
                  <input
                    type="number"
                    value={filters.priceMin}
                    onChange={(e) => setFilters({...filters, priceMin: e.target.value})}
                    placeholder="Min price"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none transition-colors bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">💰 Max Price</label>
                  <input
                    type="number"
                    value={filters.priceMax}
                    onChange={(e) => setFilters({...filters, priceMax: e.target.value})}
                    placeholder="Max price"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-green-700 focus:outline-none transition-colors bg-gray-50"
                  />
                </div>

                <button
                  onClick={() => setFilters({county: '', priceMin: '', priceMax: ''})}
                  className="w-full px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-bold transition-colors"
                >
                  ✕ Clear Filters
                </button>
              </div>
            </div>
          </div>

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            <PropertyGrid filters={filters} />
          </div>
        </div>
      </div>
    </div>
  );
}
