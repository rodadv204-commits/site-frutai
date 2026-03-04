import React, { useState } from 'react';
import { Apple, Activity, Map as MapIcon, Truck, MessageSquare, History, LifeBuoy, Camera, Globe, AlertCircle, ThumbsUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './UnifiedDashboard.css';

const UnifiedDashboard = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('scan');
    const [lang, setLang] = useState('pt');
    const [result, setResult] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [feedbackSent, setFeedbackSent] = useState(false);

    const t = {
        pt: { calories: 'Calorias', tips: 'Dicas de Conservação', report: 'Relatar Erro', send: 'Enviar Melhoria', thanks: 'Obrigado por nos ajudar a treinar!' },
        en: { calories: 'Calories', tips: 'Storage Tips', report: 'Report Error', send: 'Send Improvement', thanks: 'Thanks for helping us train!' },
        es: { calories: 'Calorías', tips: 'Consejos de Conservación', report: 'Relatar Error', send: 'Enviar Mejora', thanks: '¡Gracias por ajudarnos a entrenar!' }
    }[lang];

    const handleAnalysis = (file) => {
        // Simulação de análise Senior
        setTimeout(() => {
            setResult({
                name: { pt: 'Maçã Fuji', en: 'Fuji Apple', es: 'Manzana Fuji' },
                scientificName: 'Malus domestica',
                nutrition: { calories: 52, fiber: 2.4 },
                conservation: {
                    pt: ['Manter refrigerado', 'Evitar umidade direta'],
                    en: ['Keep refrigerated', 'Avoid direct moisture'],
                    es: ['Mantener refrigerado', 'Evitar la humedad directa']
                }
            });
        }, 1500);
    };

    const scans = [
        { id: 1, name: 'Manga Tommy', status: 'Madura', date: '2 horas atrás' },
        { id: 2, name: 'Banana Nanica', status: 'Verde', date: '1 dia atrás' },
    ];

    const requests = [
        { id: 1, user: 'Maria Souza', fruit: 'Mangas (10kg)', distance: '1.2km' },
        { id: 2, user: 'Condomínio Solar', fruit: 'Laranjas', distance: '0.5km' },
    ];

    return (
        <div className="unified-dashboard container animate-fade">
            <header className="dashboard-header">
                <div className="welcome">
                    <h1>Olá, <span className="gradient-text">{user.name.split(' ')[0]}!</span></h1>
                    <p>Seu centro de comando Frutai.</p>
                </div>
                <div className="header-actions">
                    <button className="btn btn-secondary btn-sm" onClick={() => window.location.href = '/support'}>
                        <LifeBuoy size={18} /> Suporte
                    </button>
                    <div className="status-badge glass">
                        {user.role === 'collector' ? '🌿 Coletor Ativo' : '⭐ Assinante Premium'}
                    </div>
                </div>
            </header>

            <nav className="dashboard-nav glass">
                <button
                    className={`nav-btn ${activeTab === 'scan' ? 'active' : ''}`}
                    onClick={() => setActiveTab('scan')}
                >
                    <Camera size={20} /> Nova Análise
                </button>
                <button
                    className={`nav-btn ${activeTab === 'scans' ? 'active' : ''}`}
                    onClick={() => setActiveTab('scans')}
                >
                    <Activity size={20} /> Histórico
                </button>
                {user.role === 'collector' && (
                    <button
                        className={`nav-btn ${activeTab === 'collector' ? 'active' : ''}`}
                        onClick={() => setActiveTab('collector')}
                    >
                        <Truck size={20} /> Coletas Próximas
                    </button>
                )}
                <button
                    className={`nav-btn ${activeTab === 'map' ? 'active' : ''}`}
                    onClick={() => setActiveTab('map')}
                >
                    <MapIcon size={20} /> Mapa de Preços
                </button>
            </nav>

            <div className="dashboard-content">
                {activeTab === 'scan' && (
                    <section className="dashboard-section glass animate-fade">
                        <div className="analysis-header">
                            <h3 className="gradient-text">ANÁLISE DE CAMPO</h3>
                            <div className="lang-mini">
                                <span onClick={() => setLang('pt')} className={lang === 'pt' ? 'active' : ''}>PT</span>
                                <span onClick={() => setLang('en')} className={lang === 'en' ? 'active' : ''}>EN</span>
                                <span onClick={() => setLang('es')} className={lang === 'es' ? 'active' : ''}>ES</span>
                            </div>
                        </div>

                        {!result ? (
                            <div className="upload-zone glass" onClick={() => document.getElementById('file-input').click()}>
                                <input type="file" id="file-input" hidden accept="image/*" onChange={(e) => handleAnalysis(e.target.files[0])} />
                                <div className="upload-ui">
                                    <div className="upload-bg-overlay">
                                        <img src="/C:/Users/rodri/.gemini/antigravity/brain/c84f2b0c-42b2-4851-9ccc-3cdbd97802b4/fruit_collection_premium_1772556706816.png" alt="Collection" className="upload-bg-img" />
                                    </div>
                                    <div className="pulse-circle">
                                        <Camera size={48} />
                                    </div>
                                    <p>Clique para Fotografar ou Upload</p>
                                    <span>Suporte para Frutas, Cogumelos e Legumes</span>
                                </div>
                            </div>
                        ) : (
                            <div className="result-display animate-fade">
                                <div className="result-main glass">
                                    <div className="result-img-container">
                                        <div className="result-badge-fresh">FRESH 98%</div>
                                        <span className="result-emoji">🍎</span>
                                    </div>
                                    <div className="result-info">
                                        <h2>{result.name[lang] || result.name.pt}</h2>
                                        <p className="scientific">{result.scientificName}</p>
                                        <div className="spec-grid">
                                            <div className="spec-card">
                                                <span>{t.calories}</span>
                                                <strong>{result.nutrition.calories} kcal</strong>
                                            </div>
                                            <div className="spec-card">
                                                <span>Fiber</span>
                                                <strong>{result.nutrition.fiber}g</strong>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="conservation-box glass">
                                    <h4>💡 {t.tips}</h4>
                                    <ul>
                                        {result.conservation[lang]?.map((tip, i) => <li key={i}>{tip}</li>)}
                                    </ul>
                                </div>

                                <div className="feedback-section glass">
                                    {!feedbackSent ? (
                                        <>
                                            <button className="btn-text" onClick={() => setShowFeedback(!showFeedback)}>
                                                <AlertCircle size={16} /> {t.report}
                                            </button>
                                            {showFeedback && (
                                                <div className="feedback-form animate-fade">
                                                    <textarea placeholder="Ex: O fruto é Manga, mas ele disse que é Maçã..." className="glass"></textarea>
                                                    <button className="btn btn-secondary btn-sm" onClick={() => setFeedbackSent(true)}>
                                                        {t.send}
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    ) : (
                                        <div className="feedback-success">
                                            <ThumbsUp size={20} /> {t.thanks}
                                        </div>
                                    )}
                                </div>

                                <button className="btn btn-secondary w-full" onClick={() => { setResult(null); setShowFeedback(false); setFeedbackSent(false); }}>
                                    Nova Análise
                                </button>
                            </div>
                        )}
                    </section>
                )}

                {activeTab === 'scans' && (
                    <section className="dashboard-section glass animate-fade">
                        <h3><Activity size={20} /> Histórico Sincronizado</h3>
                        <div className="scans-list">
                            {scans.map(s => (
                                <div key={s.id} className="scan-item-modern glass">
                                    <div className="scan-info">
                                        <Apple size={24} color="#2ecc71" />
                                        <div>
                                            <strong>{s.name}</strong>
                                            <span>{s.date}</span>
                                        </div>
                                    </div>
                                    <span className="status-tag">{s.status}</span>
                                </div>
                            ))}
                        </div>
                        <button className="btn btn-secondary w-full" style={{ marginTop: '2rem' }}>Ver Histórico Completo</button>
                    </section>
                )}

                {activeTab === 'collector' && (
                    <section className="dashboard-section glass animate-fade">
                        <h3><Truck size={20} /> Solicitações de Vizinhança</h3>
                        <div className="requests-list">
                            {requests.map(r => (
                                <div key={r.id} className="request-card-modern glass">
                                    <div className="req-header">
                                        <strong>{r.user}</strong>
                                        <span className="dist">{r.distance}</span>
                                    </div>
                                    <p>Excesso de <strong>{r.fruit}</strong> encontrado.</p>
                                    <div className="req-actions">
                                        <button className="btn btn-secondary btn-sm"><MessageSquare size={16} /> Falar com Dono</button>
                                        <button className="btn btn-primary btn-sm">Agendar Coleta</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {activeTab === 'map' && (
                    <section className="dashboard-section glass animate-fade">
                        <h3><MapIcon size={20} /> Onde está mais barato?</h3>
                        <div className="map-ui-placeholder glass">
                            <div className="map-view">🗺️ [Google Maps Integrado]</div>
                            <div className="map-legend">
                                <div className="legend-item">🟢 Supermercado BH: Manga R$ 2,90</div>
                                <div className="legend-item">🟡 Sacolão ABC: Manga R$ 3,50</div>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default UnifiedDashboard;
