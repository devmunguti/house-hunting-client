import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 mt-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div>
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">🏠 HouseHunt</h3>
          <p className="text-gray-400 leading-relaxed">Find your perfect home near campus. Verified listings for students, by students.</p>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4 text-white">Navigation</h4>
          <ul className="space-y-3 text-gray-400">
            <li><Link to="/" className="hover:text-green-400 transition-colors">Home</Link></li>
            <li><Link to="/listings" className="hover:text-green-400 transition-colors">Browse Listings</Link></li>
            <li><Link to="/favorites" className="hover:text-green-400 transition-colors">Saved Properties</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4 text-white">For Landlords</h4>
          <ul className="space-y-3 text-gray-400">
            <li><Link to="/register" className="hover:text-green-400 transition-colors">List Property</Link></li>
            <li><Link to="/dashboard" className="hover:text-green-400 transition-colors">Dashboard</Link></li>
            <li><Link to="/login" className="hover:text-green-400 transition-colors">Sign In</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-lg mb-4 text-white">Contact</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="mailto:support@househunt.com" className="hover:text-green-400 transition-colors">📧 support@househunt.com</a></li>
            <li><a href="tel:+254700000000" className="hover:text-green-400 transition-colors">📱 +254 700 000 000</a></li>
            <li><a href="#" className="hover:text-green-400 transition-colors">💬 Live Chat</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 pt-8 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>&copy; 2026 HouseHunt. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-green-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-green-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-green-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
