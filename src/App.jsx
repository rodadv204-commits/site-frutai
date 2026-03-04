import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './layouts/Header';
import Hero from './components/Hero';
import Support from './pages/Support';
import AdminPortal from './portals/admin/AdminPortal';
import UnifiedDashboard from './portals/user/UnifiedDashboard';
import './App.css';

import AuthPortal from './pages/AuthPortal';
import OnboardingFlow from './pages/OnboardingFlow';

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading-screen glass">Loading Frutai...</div>;
  if (!user) return <Navigate to="/auth" />;

  if (role === 'admin' && user.role !== 'admin') return <Navigate to="/dashboard" />;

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
              <ProtectedRoute>
                <UnifiedDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <footer className="footer container animate-fade">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="gradient-text">FRUTAI</h3>
            <p>Inteligência de Alimentos para uma vida sênior.</p>
          </div>
          <div className="footer-links">
            <Link to="/support">Suporte</Link>
            <Link to="/auth">Entrar</Link>
            {user && <span className="logout-link" onClick={logout}>Sair</span>}
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Frutai. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <AppContent />
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
