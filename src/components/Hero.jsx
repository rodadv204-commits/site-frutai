import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Globe } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const navigate = useNavigate();

    return (
        <section className="hero container animate-fade">
            <div className="hero-content">
                <div className="badge-senior glass">
                    <Sparkles size={16} /> <span>INTELIGÊNCIA ALIMENTAR 2.0</span>
                </div>
                <h1 className="hero-title">
                    Sua Saúde Sênior <br />
                    <span className="gradient-text">Em Tempo Real.</span>
                </h1>
                <p className="hero-subtitle">
                    A primeira IA do mundo capaz de diagnosticar frutas, legumes e cogumelos com precisão enterprise. Sem lojas, sem burocracia, direto no seu navegador.
                </p>
                <div className="hero-actions">
                    <button className="btn btn-primary btn-lg shadow-glow" onClick={() => navigate('/register')}>
                        Começar Agora <ArrowRight size={20} />
                    </button>
                    <button className="btn btn-secondary btn-lg" onClick={() => navigate('/auth')}>
                        Acessar Portal
                    </button>
                </div>
                <div className="hero-trust">
                    <div className="trust-item"><ShieldCheck size={18} /> <span>95% Accuracy</span></div>
                    <div className="trust-item"><Globe size={18} /> <span>Multilingual PT/EN/ES</span></div>
                </div>
            </div>
            <div className="hero-visual glass">
                <img src="/C:/Users/rodri/.gemini/antigravity/brain/c84f2b0c-42b2-4851-9ccc-3cdbd97802b4/frutai_portal_hero_1772556667387.png" alt="Frutai AI Visual" className="hero-img" />
                <div className="floating-card glass animate-float">
                    <div className="dot"></div>
                    <span>AI Analysis Active</span>
                </div>
            </div>
        </section>
    );
};

export default Hero;
