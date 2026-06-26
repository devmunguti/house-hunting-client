import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-3xl">🏠</span>
            <div>
              <span className="text-xl font-black text-gray-900 group-hover:text-green-700 transition-colors">HouseHunt</span>
              <p className="text-xs text-gray-500 -mt-1">Find your place. Live local.</p>
            </div>
          </Link>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex gap-8 items-center">
            <Link to="/" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Home</Link>
            <Link to="/listings" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Listings</Link>
            <a href="#" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Map</a>
            <a href="#" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Roommates</a>
            <a href="#" className="text-gray-700 hover:text-green-700 font-medium transition-colors">Resources</a>
            <a href="#" className="text-gray-700 hover:text-green-700 font-medium transition-colors">About</a>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Link to="/favorites" className="text-gray-700 hover:text-red-600 font-medium transition-colors flex items-center gap-1 hidden sm:flex">
              ❤️ <span>Saved</span>
            </Link>
            
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                </div>
                {user.role === 'landlord' && (
                  <Link to="/add-property" className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors font-medium">
                    + Add Property
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-red-300 hover:text-red-600 transition-colors font-medium"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="px-4 py-2 text-green-700 hover:bg-green-50 rounded-lg transition-colors font-medium">
                  Log In
                </Link>
                <Link to="/register" className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors font-medium whitespace-nowrap">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
