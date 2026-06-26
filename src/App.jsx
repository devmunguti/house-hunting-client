import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Listings from './pages/Listings';
import PropertyDetails from './pages/PropertyDetails';
import EditProperty from './pages/PropertyDetails/EditProperty';
import Favorites from './pages/Favorites';
import Dashboard from './pages/Dashboard';
import AddProperty from './pages/Listings/AddProperty';
import AdminDashboard from './pages/Dashboard/AdminDashboard';

// Protected Route Component
function ProtectedRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
}

// Landlord Route Component
function LandlordRoute({ children }) {
  const { user, token } = useAuth();
  return token && (user?.role === 'landlord' || user?.role === 'admin') ? children : <Navigate to="/login" />;
}

// Main App Content
function AppContent() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/properties/:id" element={<PropertyDetails />} />
          <Route path="/favorites" element={<Favorites />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

          {/* Landlord Routes */}
          <Route path="/add-property" element={<LandlordRoute><AddProperty /></LandlordRoute>} />
          <Route path="/edit-property/:id" element={<LandlordRoute><EditProperty /></LandlordRoute>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
