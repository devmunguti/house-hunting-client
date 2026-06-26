import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { propertyService } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import PropertyCard from '../../components/PropertyCard';

export default function Dashboard() {
  const { user, token } = useAuth();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProperties: 0,
    totalViews: 0,
    averagePrice: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (user?.role === 'landlord') {
          const response = await propertyService.getUserProperties(token);
          setProperties(response.data.properties);
          setStats({
            totalProperties: response.data.total,
            totalViews: response.data.total * 5, // Mock data
            averagePrice: response.data.properties.length > 0
              ? Math.round(response.data.properties.reduce((sum, p) => sum + p.price, 0) / response.data.properties.length)
              : 0
          });
        }
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user, token]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="text-right">
          <p className="text-gray-600">Welcome back</p>
          <p className="text-2xl font-bold">{user?.name}</p>
        </div>
      </div>

      {/* Stats */}
      {user?.role === 'landlord' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-md p-8 border-2 border-green-200">
            <p className="text-gray-600 text-sm font-bold">🏠 Total Properties</p>
            <p className="text-5xl font-bold text-green-700 mt-4">{stats.totalProperties}</p>
            <p className="text-gray-500 text-xs mt-2">Active listings</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-md p-8 border-2 border-blue-200">
            <p className="text-gray-600 text-sm font-bold">👀 Total Views</p>
            <p className="text-5xl font-bold text-blue-700 mt-4">{stats.totalViews}</p>
            <p className="text-gray-500 text-xs mt-2">Property visits</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-md p-8 border-2 border-purple-200">
            <p className="text-gray-600 text-sm font-bold">💰 Avg Price</p>
            <p className="text-4xl font-bold text-purple-700 mt-4">KES {stats.averagePrice.toLocaleString()}</p>
            <p className="text-gray-500 text-xs mt-2">Per month</p>
          </div>
        </div>
      )}

      {/* Content */}
      {user?.role === 'landlord' ? (
        <div>
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Your Properties</h2>
              <p className="text-gray-600 mt-2">Manage your listings</p>
            </div>
            <Link to="/add-property" className="inline-block px-6 py-3 bg-gradient-to-r from-green-700 to-emerald-700 text-white rounded-lg font-bold hover:shadow-lg transition-all transform hover:scale-105">
              + Add Property
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
            </div>
          ) : properties.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
              <p className="text-gray-600 mb-4 text-lg">🏚️ No properties listed yet</p>
              <p className="text-gray-500 mb-6">Get started by adding your first property</p>
              <Link to="/add-property" className="inline-block px-8 py-3 bg-gradient-to-r from-green-700 to-emerald-700 text-white rounded-lg font-bold hover:shadow-lg transition-all">
                Create Your First Listing →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.map(property => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-16 text-center border-2 border-green-200">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">🏠 Tenant Dashboard</h2>
          <p className="text-gray-600 mb-8 text-lg">Browse available properties and save your favorites.</p>
          <Link to="/listings" className="inline-block px-8 py-4 bg-gradient-to-r from-green-700 to-emerald-700 text-white rounded-lg font-bold hover:shadow-lg transition-all text-lg">
            Browse Properties →
          </Link>
        </div>
      )}
    </div>
  );
}
