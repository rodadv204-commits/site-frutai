import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Shield, User, Lock, Mail, ChevronRight, Globe } from 'lucide-react';
import './AuthPortal.css';

const AuthPortal = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [lang, setLang] = useState('pt');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const t = {
        pt: {
            title: 'HOSPITALIDADE EXECUTIVA',
            subtitle: 'Faça login no ecossistema Frutai Senior.',
            email: 'E-mail Corporativo',
            pass: 'Sua Senha',
            login: 'Acessar Inteligência',
            noAccount: 'Novo no Frutai?',
            register: 'Inicie sua Inscrição Senior',
            price: 'Plano Premium: R$ 4,90/mês'
        },
        en: {
            title: 'EXECUTIVE HOSPITALITY',
            subtitle: 'Log in to the Frutai Senior ecosystem.',
            email: 'Corporate Email',
            pass: 'Your Password',
            login: 'Access Intelligence',
            noAccount: 'New to Frutai?',
            register: 'Start Senior Enrollment',
            price: 'Premium Plan: $4.90/mo'
        },
        es: {
            title: 'HOSPITALIDAD EJECUTIVA',
            subtitle: 'Inicie sesión en el ecosistema Frutai Senior.',
            email: 'Correo Corporativo',
            pass: 'Su Contraseña',
            login: 'Acceder Inteligencia',
            noAccount: '¿Nuevo en Frutai?',
            register: 'Iniciar su Inscripción Senior',
            price: 'Plan Premium: R$ 4,90/mes'
        }
    }[lang];

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulação de login sênior
        login('user');
        navigate('/dashboard');
    };

    return (
        <div className="auth-portal container animate-fade">
            <div className="lang-switcher">
                <Globe size={18} />
                <span onClick={() => setLang('pt')} className={lang === 'pt' ? 'active' : ''}>PT</span>
                <span onClick={() => setLang('en')} className={lang === 'en' ? 'active' : ''}>EN</span>
                <span onClick={() => setLang('es')} className={lang === 'es' ? 'active' : ''}>ES</span>
            </div>

            <div className="auth-card glass">
                <div className="auth-header">
                    <div className="brand-dot"></div>
                    <h2>{t.title}</h2>
                    <p>{t.subtitle}</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>{t.email}</label>
                        <div className="input-group">
                            <Mail size={20} className="input-icon" />
                            <input
                                type="email"
                                className="input-glass"
                                placeholder="name@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>{t.pass}</label>
                        <div className="input-group">
                            <Lock size={20} className="input-icon" />
                            <input
                                type="password"
                                className="input-glass"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-full">
                        {t.login} <ChevronRight size={20} />
                    </button>
                </form>

                <div className="auth-footer">
                    <p>{t.noAccount} <span onClick={() => navigate('/register')} className="link-text">{t.register}</span></p>
                    <div className="premium-badge">
                        <span>{t.price}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPortal;
