import React, { useState } from 'react';
import { Users, Activity, ShieldCheck, MapPin, Search, ChevronRight, Apple, Clock } from 'lucide-react';
import './AdminPortal.css';

const AdminPortal = () => {
    const [selectedUser, setSelectedUser] = useState(null);

    const stats = [
        { label: 'Usuários Ativos', value: '1,284', icon: <Users />, color: '#10b981' },
        { label: 'Análises Hoje', value: '452', icon: <Activity />, color: '#3b82f6' },
        { label: 'Precisão IA', value: '98.2%', icon: <ShieldCheck />, color: '#f59e0b' },
    ];

    const users = [
        { id: 1, name: 'Rodrigo M.', scans: 45, lastActive: '2 min atrás', role: 'Premium' },
        { id: 2, name: 'Sênior Alpha', scans: 12, lastActive: '1 hora atrás', role: 'Gratuito' },
        { id: 3, name: 'EcoCollector', scans: 89, lastActive: 'Ativo agora', role: 'Colocador' },
    ];

    const userScans = [
        { id: 101, fruit: 'Manga Tommy', date: '02/03/2026', location: 'Belo Horizonte, MG', coords: '-19.9167, -43.9345', result: 'Madura' },
        { id: 102, fruit: 'Cogumelo Paris', date: '01/03/2026', location: 'Nova Lima, MG', coords: '-19.9867, -43.8475', result: 'Fresco' },
    ];

    return (
        <div className="admin-portal container animate-fade">
            <header className="admin-header">
                <div>
                    <h1 className="gradient-text">CENTRAL DE COMANDO</h1>
                    <p>Monitoramento Global Frutai</p>
                </div>
                <div className="search-bar glass">
                    <Search size={18} />
                    <input type="text" placeholder="Buscar usuário ou localização..." />
                </div>
            </header>

            <div className="stats-grid">
                {stats.map((s, i) => (
                    <div key={i} className="stat-card glass" style={{ borderLeft: `4px solid ${s.color}` }}>
                        <div className="stat-icon" style={{ color: s.color }}>{s.icon}</div>
                        <div className="stat-info">
                            <span>{s.label}</span>
                            <strong>{s.value}</strong>
                        </div>
                    </div>
                ))}
            </div>

            <div className="admin-main-grid">
                <section className="users-section glass">
                    <div className="section-header">
                        <h3><Users size={20} /> Usuários Recentes</h3>
                    </div>
                    <div className="user-list">
                        {users.map(u => (
                            <div
                                key={u.id}
                                className={`user-row ${selectedUser?.id === u.id ? 'active' : ''}`}
                                onClick={() => setSelectedUser(u)}
                            >
                                <div className="user-info">
                                    <strong>{u.name}</strong>
                                    <span>{u.role}</span>
                                </div>
                                <div className="user-meta">
                                    <strong>{u.scans} scans</strong>
                                    <span>{u.lastActive}</span>
                                </div>
                                <ChevronRight size={16} />
                            </div>
                        ))}
                    </div>
                </section>

                <section className="detail-section glass">
                    {selectedUser ? (
                        <div className="user-details animate-fade">
                            <div className="detail-header">
                                <h2>Histórico de {selectedUser.name}</h2>
                                <span className="badge">{selectedUser.role}</span>
                            </div>

                            <div className="scans-timeline">
                                {userScans.map(scan => (
                                    <div key={scan.id} className="scan-detail-card glass">
                                        <div className="scan-line-1">
                                            <div className="food">
                                                <Apple size={18} />
                                                <strong>{scan.fruit}</strong>
                                            </div>
                                            <span className="res">{scan.result}</span>
                                        </div>
                                        <div className="scan-line-2">
                                            <div className="loc">
                                                <MapPin size={14} />
                                                <span>{scan.location}</span>
                                            </div>
                                            <span className="date">{scan.date}</span>
                                        </div>
                                        <div className="gps-preview">
                                            URL Mapa: <code>https://maps.google.com/?q={scan.coords}</code>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="empty-state">
                            <Users size={48} opacity={0.2} />
                            <p>Selecione um usuário para ver detalhes de localização e análises.</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default AdminPortal;
