import React, { useState } from 'react';
import { Apple, Activity, Map as MapIcon, Truck, MessageSquare, History, LifeBuoy } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './UnifiedDashboard.css';

const UnifiedDashboard = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('scans');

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
                    className={`nav-btn ${activeTab === 'scans' ? 'active' : ''}`}
                    onClick={() => setActiveTab('scans')}
                >
                    <Activity size={20} /> Meus Scans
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
