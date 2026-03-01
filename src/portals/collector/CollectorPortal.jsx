import React from 'react';
import { MapPin, MessageSquare, History, CheckCircle } from 'lucide-react';
import './CollectorPortal.css';

const CollectorPortal = () => {
    const requests = [
        { id: 1, user: 'Maria Souza', fruit: 'Mangas (10kg)', distance: '1.2km', status: 'Novo' },
        { id: 2, user: 'Condomínio Solar', fruit: 'Bananas e Laranjas', distance: '0.5km', status: 'Novo' },
        { id: 3, name: 'João P.', fruit: 'Goiabas', distance: '3.0km', status: 'Em andamento' },
    ];

    return (
        <div className="collector-portal container">
            <header className="collector-header animate-fade">
                <div className="header-info">
                    <h1>Central do Coletor 🌿</h1>
                    <p>Você já evitou 124kg de desperdício este mês!</p>
                </div>
                <div className="collector-status glass">
                    <span className="dot green"></span> Online para Coletas
                </div>
            </header>

            <div className="collector-content">
                <section className="requests-section glass animate-fade">
                    <div className="section-header">
                        <h3><MapPin size={20} /> Solicitações Pendentes (Próximo a você)</h3>
                    </div>
                    <div className="requests-list">
                        {requests.map(req => (
                            <div key={req.id} className="request-card glass">
                                <div className="req-header">
                                    <span className="req-user">{req.user || req.name}</span>
                                    <span className={`req-status ${req.status.toLowerCase().replace(' ', '-')}`}>
                                        {req.status}
                                    </span>
                                </div>
                                <div className="req-body">
                                    <p><strong>Excesso:</strong> {req.fruit}</p>
                                    <p><strong>Distância:</strong> {req.distance}</p>
                                </div>
                                <div className="req-actions">
                                    <button className="btn btn-secondary btn-sm"><MessageSquare size={16} /> Chat</button>
                                    <button className="btn btn-primary btn-sm"><CheckCircle size={16} /> Aceitar</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="collector-history glass animate-fade">
                    <h3><History size={20} /> Seu Histórico de Impacto</h3>
                    <div className="impact-stats">
                        <div className="impact-item">
                            <span className="impact-val">48</span>
                            <span className="impact-lbl">Coletas Feitas</span>
                        </div>
                        <div className="impact-item">
                            <span className="impact-val">12</span>
                            <span className="impact-lbl">Kits Montados</span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default CollectorPortal;
