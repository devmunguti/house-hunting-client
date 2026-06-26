import { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { propertyService } from '../../services/api';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [allProperties, setAllProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role !== 'admin') {
      window.location.href = '/';
      return;
    }

    const fetchProperties = async () => {
      try {
        const response = await propertyService.getAllProperties({ limit: 100 });
        setAllProperties(response.data.properties);
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [user]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-6xl mb-4">🚫</div>
        <p className="text-3xl font-bold text-red-600">Access Denied</p>
        <p className="text-gray-600 mt-4">You don't have permission to view this page.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold">👑 Admin Dashboard</h1>
          <p className="text-lg font-light mt-2">Manage all properties and landlords</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-md p-8 border-2 border-green-200">
            <p className="text-gray-600 text-sm font-bold">🏠 Total Properties</p>
            <p className="text-5xl font-bold text-green-700 mt-4">{allProperties.length}</p>
            <p className="text-gray-500 text-xs mt-2">Active listings</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-md p-8 border-2 border-blue-200">
            <p className="text-gray-600 text-sm font-bold">💰 Total Value</p>
            <p className="text-4xl font-bold text-blue-700 mt-4">KES {(allProperties.reduce((sum, p) => sum + p.price, 0) / 1000).toFixed(0)}K</p>
            <p className="text-gray-500 text-xs mt-2">Monthly revenue</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-md p-8 border-2 border-purple-200">
            <p className="text-gray-600 text-sm font-bold">👥 Landlords</p>
            <p className="text-5xl font-bold text-purple-700 mt-4">{new Set(allProperties.map(p => p.owner._id)).size}</p>
            <p className="text-gray-500 text-xs mt-2">Active landlords</p>
          </div>
        </div>

        {/* Properties Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-100">
          <div className="px-8 py-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-indigo-50">
            <h2 className="text-2xl font-bold text-gray-900">📋 All Properties</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="px-8 py-4 text-left text-sm font-bold text-gray-900">Title</th>
                  <th className="px-8 py-4 text-left text-sm font-bold text-gray-900">Landlord</th>
                  <th className="px-8 py-4 text-left text-sm font-bold text-gray-900">Location</th>
                  <th className="px-8 py-4 text-left text-sm font-bold text-gray-900">Price</th>
                  <th className="px-8 py-4 text-left text-sm font-bold text-gray-900">Details</th>
                  <th className="px-8 py-4 text-left text-sm font-bold text-gray-900">Listed</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-8 py-8 text-center">
                      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-700"></div>
                    </td>
                  </tr>
                ) : allProperties.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-8 py-8 text-center text-gray-600">No properties found</td>
                  </tr>
                ) : (
                  allProperties.map(property => (
                    <tr key={property._id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-4 font-bold text-gray-900">{property.title}</td>
                      <td className="px-8 py-4 text-gray-700">{property.owner.name}</td>
                      <td className="px-8 py-4 text-gray-600">{property.location}, {property.county}</td>
                      <td className="px-8 py-4 font-bold text-green-700">KES {property.price.toLocaleString()}</td>
                      <td className="px-8 py-4 text-gray-600">{property.bedrooms}🛏️ {property.bathrooms}🚿</td>
                      <td className="px-8 py-4 text-sm text-gray-500">{new Date(property.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
