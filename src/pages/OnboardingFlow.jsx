import React, { useState, useMemo } from 'react';
import { CreditCard, CheckCircle, Smartphone, UserPlus, Mail, Lock, User, ChevronRight, Globe, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './OnboardingFlow.css';

const OnboardingFlow = () => {
    const [step, setStep] = useState(1);
    const [lang, setLang] = useState('pt');
    const [isEmailSent, setIsEmailSent] = useState(false);
    const [isVerified, setIsVerified] = useState(false);
    const [nickname, setNickname] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        setIsEmailSent(true);
        // Simulação: Após 3 segundos o usuário "clica no link"
        setTimeout(() => {
            setIsVerified(true);
        }, 3000);
    };

    if (isEmailSent && !isVerified) {
        return (
            <div className="onboarding-container container animate-fade">
                <div className="onboarding-card glass text-center" style={{ padding: '4rem' }}>
                    <div className="pulse-circle"><Mail size={40} /></div>
                    <h2 className="gradient-text">VERIFIQUE SEU E-MAIL</h2>
                    <p>Enviamos um link de autorização para o seu endereço.</p>
                    <div className="loader-line"></div>
                    <span className="text-muted" style={{ fontSize: '0.8rem' }}>Simulação: O link será auto-clicado em 3 segundos...</span>
                </div>
            </div>
        );
    }

    if (isVerified && step === 1) {
        return (
            <div className="onboarding-container container animate-fade">
                <div className="onboarding-card glass">
                    <div className="stripe-box">IDENTIDADE CONFIRMADA!</div>
                    <h2 className="gradient-text">QUASE LÁ, SENIOR.</h2>
                    <p>Como devemos te chamar no portal?</p>
                    <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                        <div className="input-group">
                            <User className="input-icon" size={20} />
                            <input
                                type="text"
                                placeholder="Seu apelido ou nome"
                                required
                                value={nickname}
                                onChange={(e) => setNickname(e.target.value)}
                                className="input-glass"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-full shadow-glow">
                            Continuar para Assinatura <ArrowRight size={18} />
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    const t = useMemo(() => ({
        pt: {
            step1: 'Identidade',
            step2: 'Assinatura',
            step3: 'Acesso',
            title1: 'CRIAÇÃO DE PERFIL SENIOR',
            subtitle1: 'Inicie sua jornada no ecossistema Frutai.',
            name: 'Nome Completo',
            email: 'E-mail Corporativo',
            pass: 'Sua Senha',
            next: 'Prosseguir para Checkout',
            title2: 'ASSINATURA PREMIUM',
            subtitle2: 'Desbloqueie o processamento de IA ilimitado.',
            stripe: 'STRIPE SECURE CHECKOUT',
            confirm: 'Confirmar Assinatura (R$ 4,90)',
            back: 'Revisar Dados',
            title3: 'BEM-VINDO AO CLUBE, ',
            subtitle3: 'Sua infraestrutura premium está pronta.',
            dashboard: 'Acessar Inteligência'
        },
        en: {
            step1: 'Identity',
            step2: 'Subscription',
            step3: 'Access',
            title1: 'SENIOR PROFILE CREATION',
            subtitle1: 'Start your journey in the Frutai ecosystem.',
            name: 'Full Name',
            email: 'Corporate Email',
            pass: 'Your Password',
            next: 'Proceed to Checkout',
            title2: 'PREMIUM SUBSCRIPTION',
            subtitle2: 'Unlock unlimited AI processing.',
            stripe: 'STRIPE SECURE CHECKOUT',
            confirm: 'Confirm Subscription ($4.90)',
            back: 'Review Data',
            title3: 'WELCOME TO THE CLUB, ',
            subtitle3: 'Your premium infrastructure is ready.',
            dashboard: 'Access Intelligence'
        },
        es: {
            step1: 'Identidad',
            step2: 'Suscripción',
            step3: 'Acceso',
            title1: 'CREACIÓN DE PERFIL SENIOR',
            subtitle1: 'Inicie su viaje en el ecosistema Frutai.',
            name: 'Nombre Completo',
            email: 'Correo Corporativo',
            pass: 'Su Contraseña',
            next: 'Proceder al Pago',
            title2: 'SUSCRIPCIÓN PREMIUM',
            subtitle2: 'Desbloquee procesamiento de IA ilimitado.',
            stripe: 'STRIPE SECURE CHECKOUT',
            confirm: 'Confirmar Suscripción (R$ 4,90)',
            back: 'Revisar Datos',
            title3: 'BIENVENIDO AL CLUB, ',
            subtitle3: 'Su infraestructura premium está lista.',
            dashboard: 'Acceder Inteligencia'
        }
    })[lang], [lang]);

    const handleFinish = () => {
        login('user');
        navigate('/dashboard');
    };

    return (
        <div className="onboarding-container container animate-fade">
            <div className="lang-switcher-reg">
                <Globe size={18} />
                <span onClick={() => setLang('pt')} className={lang === 'pt' ? 'active' : ''}>PT</span>
                <span onClick={() => setLang('en')} className={lang === 'en' ? 'active' : ''}>EN</span>
                <span onClick={() => setLang('es')} className={lang === 'es' ? 'active' : ''}>ES</span>
            </div>

            <div className="onboarding-steps">
                <div className={`step-block ${step >= 1 ? 'active' : ''}`}>
                    <div className="step-num">01</div>
                    <div className="step-lab">{t.step1}</div>
                </div>
                <div className="step-line"></div>
                <div className={`step-block ${step >= 2 ? 'active' : ''}`}>
                    <div className="step-num">02</div>
                    <div className="step-lab">{t.step2}</div>
                </div>
                <div className="step-line"></div>
                <div className={`step-block ${step >= 3 ? 'active' : ''}`}>
                    <div className="step-num">03</div>
                    <div className="step-lab">{t.step3}</div>
                </div>
            </div>

            <div className="onboarding-card glass">
                {step === 1 && (
                    <div className="step-content">
                        <UserPlus size={48} className="step-icon gradient-text" />
                        <h2>{t.title1}</h2>
                        <p>{t.subtitle1}</p>

                        <form onSubmit={handleRegister} className="form-group-reg">
                            <div className="input-group">
                                <User size={20} className="input-icon" />
                                <input type="text" placeholder={t.name} className="input-glass" required />
                            </div>
                            <div className="input-group">
                                <Mail size={20} className="input-icon" />
                                <input type="email" placeholder={t.email} className="input-glass" required />
                            </div>
                            <div className="input-group">
                                <Lock size={20} className="input-icon" />
                                <input type="password" placeholder={t.pass} className="input-glass" required />
                            </div>
                            <button type="submit" className="btn btn-primary w-full">
                                {t.next} <ChevronRight size={20} />
                            </button>
                        </form>
                    </div>
                )}

                {step === 2 && (
                    <div className="step-content">
                        <CreditCard size={48} className="step-icon gradient-text" />
                        <h2>{t.title2}</h2>
                        <p>{t.subtitle2}</p>

                        <div className="stripe-box glass">
                            <div className="stripe-head">
                                <div className="stripe-dot"></div>
                                <span>{t.stripe}</span>
                            </div>
                            <div className="stripe-body">
                                <h3>R$ 4,90</h3>
                                <p>Frutai Senior Monthly</p>
                                <div className="mock-card">
                                    <span>•••• •••• •••• 4242</span>
                                    <div className="visa-logo">VISA</div>
                                </div>
                            </div>
                        </div>

                        <button className="btn btn-primary w-full" onClick={() => setStep(3)}>
                            {t.confirm}
                        </button>
                        <button className="btn-text-senior" onClick={() => setStep(1)}>{t.back}</button>
                    </div>
                )}

                {step === 3 && (
                    <div className="step-content animate-fade">
                        <CheckCircle size={64} color="#10b981" className="step-icon" />
                        <h2>{t.title3} ROD!</h2>
                        <p>{t.subtitle3}</p>

                        <div className="access-options">
                            <div className="access-item glass">
                                <Smartphone size={24} />
                                <span>PWA Mobile Web</span>
                            </div>
                            <div className="access-item glass">
                                <Smartphone size={24} />
                                <span>Cloud Desktop</span>
                            </div>
                        </div>

                        <button className="btn btn-primary w-full" onClick={handleFinish}>
                            {t.dashboard}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OnboardingFlow;
