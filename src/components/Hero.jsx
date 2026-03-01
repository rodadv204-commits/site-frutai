import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    const navigate = useNavigate();
    return (
        <section className="hero container">
            <div className="hero-text animate-fade">
                <h1 className="hero-title">
                    Sua Saúde, <span className="gradient-text">Nossa Inteligência.</span>
                </h1>
                <p className="hero-subtitle">
                    O Frutai analisa o estado das suas frutas em tempo real e ajuda você a
                    evitar o desperdício, economizar dinheiro e comer melhor.
                </p>
                <div className="hero-cta">
                    <button className="btn btn-primary" onClick={() => navigate('/register')}>Começar Agora - R$ 4,90</button>
                    <button className="btn btn-secondary" onClick={() => navigate('/auth')}>Ver Portais</button>
                </div>
            </div>
            <div className="hero-visual animate-fade">
                <div className="glass-card">
                    <div className="card-header">
                        <span className="dot red"></span>
                        <span className="dot yellow"></span>
                        <span className="dot green"></span>
                    </div>
                    <div className="card-body">
                        <div className="scan-line"></div>
                        <span className="scan-fruit">🍎</span>
                        <div className="scan-result">
                            <span className="result-label">Estado Detectado:</span>
                            <span className="result-value fresh">Fresco (98%)</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
