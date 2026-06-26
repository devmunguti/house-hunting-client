import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { propertyService } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await propertyService.getSingleProperty(id);
        setProperty(response.data.property);
      } catch (error) {
        console.error('Error fetching property:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) return <div className="text-center py-24"><div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div></div>;
  if (!property) return <div className="text-center py-24 text-2xl text-gray-600">Property not found</div>;

  const isOwner = user && user.id === property.owner._id;

  return (
    <div>
      {/* Header */}
      <div className="bg-gray-50 py-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-900">{property.title}</h1>
          <p className="text-gray-600 mt-2">📍 {property.location}, {property.county}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image */}
            <div className="w-full h-96 bg-gray-200 rounded-2xl overflow-hidden mb-8 shadow-lg">
              {property.image ? (
                <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400">
                  <span className="text-gray-600 font-bold">No Image Available</span>
                </div>
              )}
            </div>

            {/* Key Details */}
            <div className="grid grid-cols-3 gap-4 mb-8 bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border-2 border-green-100">
              <div className="text-center">
                <p className="text-gray-600 text-sm font-medium">🛏️ Bedrooms</p>
                <p className="text-3xl font-bold text-green-700 mt-2">{property.bedrooms}</p>
              </div>
              <div className="text-center border-l-2 border-r-2 border-green-200">
                <p className="text-gray-600 text-sm font-medium">🚿 Bathrooms</p>
                <p className="text-3xl font-bold text-green-700 mt-2">{property.bathrooms}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-sm font-medium">💰 Price/Month</p>
                <p className="text-2xl font-bold text-green-700 mt-2">KES {property.price.toLocaleString()}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">About This Property</h2>
              <p className="text-gray-600 leading-relaxed text-lg">{property.description}</p>
            </div>

            {/* Location Info */}
            <div className="bg-blue-50 p-6 rounded-2xl border-2 border-blue-200">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">📍 Location Details</h2>
              <div className="space-y-2 text-gray-700">
                <p><span className="font-bold">County:</span> {property.county}</p>
                <p><span className="font-bold">Area:</span> {property.location}</p>
                {property.latitude && property.longitude && (
                  <p><span className="font-bold">Coordinates:</span> {property.latitude.toFixed(4)}, {property.longitude.toFixed(4)}</p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 border-2 border-green-100">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">👤 Landlord Info</h2>

              <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-100">
                <p className="text-gray-600 text-sm font-medium">Listed by</p>
                <p className="font-bold text-lg text-gray-900 mt-1">{property.owner.name}</p>
                <p className="text-green-700 font-medium mt-3">📧 {property.owner.email}</p>
              </div>

              {isOwner ? (
                <div className="space-y-3">
                  <button
                    onClick={() => navigate(`/edit-property/${property._id}`)}
                    className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:shadow-lg transition-all font-bold"
                  >
                    ✏️ Edit Property
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this property?')) {
                        propertyService.deleteProperty(property._id, token).then(() => {
                          navigate('/dashboard');
                        });
                      }
                    }}
                    className="w-full px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:shadow-lg transition-all font-bold"
                  >
                    🗑️ Delete Property
                  </button>
                </div>
              ) : (
                <>
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-green-700 to-emerald-700 text-white rounded-lg hover:shadow-lg transition-all font-bold mb-3">
                    💬 Contact Landlord
                  </button>
                  <button className="w-full px-4 py-3 border-2 border-red-500 text-red-600 rounded-lg hover:bg-red-50 transition-all font-bold">
                    ❤️ Save Property
                  </button>
                </>
              )}

              <div className="mt-6 pt-6 border-t-2 border-gray-200 text-sm text-gray-500">
                <p>Listed on {new Date(property.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
