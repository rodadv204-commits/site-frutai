import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Shield, User, Truck, ChevronRight } from 'lucide-react';
import './AuthPortal.css';

const AuthPortal = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (role) => {
        login(role);
        if (role === 'admin') navigate('/admin');
        if (role === 'user') navigate('/dashboard');
        if (role === 'collector') navigate('/collector');
    };

    return (
        <div className="auth-portal container animate-fade">
            <div className="auth-card glass">
                <h2>Bem-vindo ao <span className="gradient-text">Frutai</span></h2>
                <p>Escolha o seu perfil para acessar a plataforma:</p>

                <div className="role-options">
                    <div className="role-card glass" onClick={() => handleLogin('user')}>
                        <div className="role-icon"><User size={24} /></div>
                        <div className="role-text">
                            <h4>Cliente Premium</h4>
                            <span>Acesse seus scans e marketplace</span>
                        </div>
                        <ChevronRight size={20} />
                    </div>

                    <div className="role-card glass" onClick={() => handleLogin('collector')}>
                        <div className="role-icon"><Truck size={24} /></div>
                        <div className="role-text">
                            <h4>Coletor</h4>
                            <span>Gerencie coletas na vizinhança</span>
                        </div>
                        <ChevronRight size={20} />
                    </div>

                    <div className="role-card glass admin-role" onClick={() => handleLogin('admin')}>
                        <div className="role-icon"><Shield size={24} /></div>
                        <div className="role-text">
                            <h4>Administrador</h4>
                            <span>Gestão CRM e financeira</span>
                        </div>
                        <ChevronRight size={20} />
                    </div>
                </div>

                <div className="register-promo">
                    <p>Novo por aqui? <strong>Cadastre-se para o Plano Premium por R$ 4,90</strong></p>
                    <button className="btn btn-primary" onClick={() => navigate('/')}>Ir para Landing Page</button>
                </div>
            </div>
        </div>
    );
};

export default AuthPortal;
