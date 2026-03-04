import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, LogOut } from 'lucide-react';
import './Header.css';

import { useLanguage } from '../context/LanguageContext';

const Header = () => {
    const { user, logout } = useAuth();
    const { language, changeLanguage } = useLanguage();
    const navigate = useNavigate();

    return (
        <header className="header glass">
            <div className="container header-content">
                <Link to="/" className="brand">
                    <div className="logo-dot"></div>
                    <span className="gradient-text">FRUTAI</span>
                    <span className="executive-tag">WEB</span>
                </Link>

                <nav className="nav">
                    <div className="language-switcher">
                        <button className={`lang-btn ${language === 'pt' ? 'active' : ''}`} onClick={() => changeLanguage('pt')}>🇧🇷</button>
                        <button className={`lang-btn ${language === 'en' ? 'active' : ''}`} onClick={() => changeLanguage('en')}>🇺🇸</button>
                        <button className={`lang-btn ${language === 'es' ? 'active' : ''}`} onClick={() => changeLanguage('es')}>🇪🇸</button>
                    </div>
                    <Link to="/support">Suporte</Link>
                    {user ? (
                        <div className="user-menu">
                            <button className="btn btn-secondary btn-small" onClick={() => navigate('/dashboard')}>

                                <User size={18} /> Dashboard
                            </button>
                            <button className="btn-icon" onClick={logout}>
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <Link to="/auth" className="btn btn-primary btn-small">Acessar</Link>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;
