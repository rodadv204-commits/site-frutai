import React from 'react';
import { Apple, Calendar, Activity, ShoppingCart, Map as MapIcon } from 'lucide-react';
import './UserDashboard.css';

const UserDashboard = () => {
    const scans = [
        { id: 1, name: 'Manga Tommy', status: 'Madura', date: '2 horas atrás', nutri: 'Vitamina A+' },
        { id: 2, name: 'Banana Nanica', status: 'Verde', date: '1 dia atrás', nutri: 'Potássio High' },
    ];

    return (
        <div className="user-dashboard container">
            <header className="user-header animate-fade">
                <div className="welcome-section">
                    <h1>Olá, <span className="gradient-text">Rod!</span></h1>
                    <p>Você já salvou 12kg de alimentos este mês.</p>
                </div>
                <div className="premium-badge glass">
                    ⭐ ASSINANTE PREMIUM
                </div>
            </header>

            <div className="user-content">
                <section className="scans-section glass animate-fade">
                    <h3><Activity size={20} /> Histórico de Scans Cloud</h3>
                    <div className="scans-list">
                        {scans.map(scan => (
                            <div key={scan.id} className="scan-item glass">
                                <div className="scan-main">
                                    <Apple size={30} color="#2ecc71" />
                                    <div>
                                        <h4>{scan.name}</h4>
                                        <span>{scan.date}</span>
                                    </div>
                                </div>
                                <div className="scan-meta">
                                    <span className="badge-nutri">{scan.nutri}</span>
                                    <span className="status-tag">{scan.status}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="marketplace-section glass animate-fade">
                    <h3><MapIcon size={20} /> Mapa de Preços (Beta)</h3>
                    <p className="beta-text">Encontre a fruta mais barata perto de você.</p>
                    <div className="map-placeholder glass">
                        <span>🗺️ Mapa Interativo Google Maps</span>
                        <p>Supermercado BH: Laranja R$ 3,50/kg</p>
                    </div>
                    <button className="btn btn-secondary w-full" style={{ marginTop: '1rem' }}>
                        <ShoppingCart size={18} /> Ver Ofertas Locais
                    </button>
                </section>
            </div>
        </div>
    );
};

export default UserDashboard;
