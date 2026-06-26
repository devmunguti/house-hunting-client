import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { propertyService } from '../../services/api';
import PropertyCard from '../../components/PropertyCard';

export default function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState({
    location: '',
    priceMax: '',
    bedrooms: ''
  });

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await propertyService.getAllProperties({ limit: 6 });
        setFeatured(response.data.properties);
      } catch (error) {
        console.error('Error fetching featured:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = new URLSearchParams(searchParams).toString();
    navigate(`/listings?${query}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Background */}
      <div 
        className="relative h-96 bg-cover bg-center"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&h=600&fit=crop")'
        }}
      >
        <div className="absolute inset-0 flex flex-col justify-center px-4 md:px-8">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-2">
            Find a home near <span className="text-green-400">main campus.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-100 max-w-2xl">
            Browse verified off-campus housing near classes, dining, and everything you need.
          </p>
        </div>
      </div>

      {/* Search Card - Elevated */}
      <div className="bg-white relative -mt-20 px-4 md:px-8 mb-12 z-10">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-6 md:p-8 border border-gray-100">
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">📍 Where</label>
                <input
                  type="text"
                  placeholder="Search location"
                  value={searchParams.location}
                  onChange={(e) => setSearchParams({...searchParams, location: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">💰 Price Range</label>
                <input
                  type="number"
                  placeholder="Max price"
                  value={searchParams.priceMax}
                  onChange={(e) => setSearchParams({...searchParams, priceMax: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">🛏️ Bedrooms</label>
                <select
                  value={searchParams.bedrooms}
                  onChange={(e) => setSearchParams({...searchParams, bedrooms: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white"
                >
                  <option value="">Any</option>
                  <option value="1">1 Bedroom</option>
                  <option value="2">2 Bedrooms</option>
                  <option value="3">3 Bedrooms</option>
                  <option value="4">4+ Bedrooms</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-green-700 hover:bg-green-800 text-white rounded-lg font-bold transition-all transform hover:scale-105 shadow-md"
                >
                  🔍 Search
                </button>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-3 items-center">
              <span className="text-sm font-bold text-gray-700">Popular:</span>
              <button type="button" className="px-4 py-2 border-2 border-gray-200 text-gray-700 rounded-full hover:border-green-400 hover:text-green-600 font-medium transition">
                1 Bedroom
              </button>
              <button type="button" className="px-4 py-2 border-2 border-gray-200 text-gray-700 rounded-full hover:border-green-400 hover:text-green-600 font-medium transition">
                2 Bedrooms
              </button>
              <button type="button" className="px-4 py-2 border-2 border-gray-200 text-gray-700 rounded-full hover:border-green-400 hover:text-green-600 font-medium transition">
                🐾 Pet Friendly
              </button>
              <button type="button" className="px-4 py-2 border-2 border-gray-200 text-gray-700 rounded-full hover:border-green-400 hover:text-green-600 font-medium transition">
                🚴 Walk to Campus
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Why Choose HouseHunt */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Why Choose HouseHunt?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">📍</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Close to Campus</h3>
              <p className="text-gray-600">Find homes within walking or biking distance.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Verified Listings</h3>
              <p className="text-gray-600">All listings are reviewed for accuracy and safety.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Built for Students</h3>
              <p className="text-gray-600">Filters and features that fit student life.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Find Roommates</h3>
              <p className="text-gray-600">Find compatible roommates or fill your extra room.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Listings */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900">Featured Listings</h2>
          </div>
          <Link to="/listings" className="text-green-700 font-bold hover:text-green-800 text-lg transition-colors flex items-center gap-1">
            View all listings <span>→</span>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map(property => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-700 to-green-800 text-white py-16 my-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-6xl mb-4">🎓</div>
          <h2 className="text-4xl font-bold mb-4">Are you a landlord?</h2>
          <p className="text-xl text-gray-100 mb-8">List your properties and reach thousands of students looking for housing.</p>
          <Link to="/register" className="inline-block px-8 py-4 bg-white text-green-700 rounded-lg font-bold hover:bg-gray-100 transition transform hover:scale-105 text-lg shadow-lg">
            Start Listing Today →
          </Link>
        </div>
      </div>
    </div>
  );
}
