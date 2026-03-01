import React, { useState } from 'react';
import { CreditCard, CheckCircle, Smartphone, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './OnboardingFlow.css';

const OnboardingFlow = () => {
    const [step, setStep] = useState(1);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleFinish = () => {
        login('user');
        navigate('/dashboard');
    };

    return (
        <div className="onboarding-container container animate-fade">
            <div className="onboarding-steps">
                <div className={`step-indicator ${step >= 1 ? 'active' : ''}`}>1</div>
                <div className="step-line"></div>
                <div className={`step-indicator ${step >= 2 ? 'active' : ''}`}>2</div>
                <div className="step-line"></div>
                <div className={`step-indicator ${step >= 3 ? 'active' : ''}`}>3</div>
            </div>

            <div className="onboarding-card glass">
                {step === 1 && (
                    <div className="step-content">
                        <UserPlus size={48} className="step-icon" />
                        <h2>Crie sua Conta</h2>
                        <p>Comece sua jornada para o desperdício zero.</p>
                        <div className="form-group">
                            <input type="text" placeholder="Nome Completo" className="input glass" />
                            <input type="email" placeholder="E-mail" className="input glass" />
                            <input type="password" placeholder="Senha" className="input glass" />
                        </div>
                        <button className="btn btn-primary w-full" onClick={() => setStep(2)}>Próximo Passo</button>
                    </div>
                )}

                {step === 2 && (
                    <div className="step-content">
                        <CreditCard size={48} className="step-icon" />
                        <h2>Plano Premium</h2>
                        <p>Assine por apenas R$ 4,90/mês para desbloquear o Frutai Cloud.</p>
                        <div className="stripe-mock glass">
                            <div className="mock-card-head">Stripe Checkout</div>
                            <div className="mock-card-details">
                                <span>💳 **** **** **** 4242</span>
                                <span>Validade: 12/30</span>
                            </div>
                        </div>
                        <button className="btn btn-primary w-full" onClick={() => setStep(3)}>Confirmar Pagamento</button>
                        <button className="btn-text" onClick={() => setStep(1)}>Voltar</button>
                    </div>
                )}

                {step === 3 && (
                    <div className="step-content animate-fade">
                        <CheckCircle size={64} color="#2ecc71" className="step-icon" />
                        <h2>Parabéns, Rod!</h2>
                        <p>Sua assinatura foi confirmada. Agora você pode baixar o app e acessar seu painel.</p>
                        <div className="download-options">
                            <div className="download-btn glass">
                                <Smartphone size={20} /> App Store
                            </div>
                            <div className="download-btn glass">
                                <Smartphone size={20} /> Play Store
                            </div>
                        </div>
                        <button className="btn btn-primary w-full" onClick={handleFinish}>Acessar Meu Painel</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OnboardingFlow;
