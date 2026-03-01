import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './layouts/Header';
import Hero from './components/Hero';
import Support from './pages/Support';
import AdminPortal from './portals/admin/AdminPortal';
import UserDashboard from './portals/user/UserDashboard';
import CollectorPortal from './portals/collector/CollectorPortal';
import './App.css';

import AuthPortal from './pages/AuthPortal';
import OnboardingFlow from './pages/OnboardingFlow';

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" />;
  if (role && user.role !== role) return <Navigate to="/auth" />;
  return children;
};

function AppContent() {
  const { user, logout } = useAuth();

  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/auth" element={<AuthPortal />} />
          <Route path="/register" element={<OnboardingFlow />} />
          <Route path="/support" element={<Support />} />

          <Route
            path="/admin/*"
            element={
              <ProtectedRoute role="admin">
                <AdminPortal />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute role="user">
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/collector/*"
            element={
              <ProtectedRoute role="collector">
                <CollectorPortal />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      <footer className="footer container">
        <div className="footer-links">
          <a href="#">Termos</a>
          <a href="#">Privacidade</a>
          <Link to="/auth">Portais</Link>
          {user && <a href="#" onClick={logout} style={{ marginLeft: '1rem' }}>Sair</a>}
        </div>
        <p>&copy; 2026 Frutai - Inteligência de Alimentos. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
