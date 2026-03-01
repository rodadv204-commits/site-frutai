import React from 'react';
import { Users, BarChart3, ShieldCheck, Mail, Settings as SettingsIcon } from 'lucide-react';
import './AdminPortal.css';

const AdminPortal = () => {
    const stats = [
        { label: 'Usuários Totais', value: '1.284', icon: <Users size={20} /> },
        { label: 'Receita Mensal', value: 'R$ 6.291', icon: <BarChart3 size={20} /> },
        { label: 'Scans Ativos', value: '45.102', icon: <ShieldCheck size={20} /> },
    ];

    const users = [
        { id: 1, name: 'Rod Advisor', email: 'rod@gmail.com', plan: 'Premium', status: 'Ativo' },
        { id: 2, name: 'Maria Silva', email: 'maria@uol.com', plan: 'Grátis', status: 'Ativo' },
        { id: 3, name: 'José Coleta', email: 'jose@fruta.com', plan: 'Coletor', status: 'Pendente' },
    ];

    return (
        <div className="admin-portal container">
            <aside className="admin-sidebar glass">
                <div className="sidebar-item active"><BarChart3 size={20} /> Dashboard</div>
                <div className="sidebar-item"><Users size={20} /> Gerenciar Usuários</div>
                <div className="sidebar-item"><Mail size={20} /> Mensagens</div>
                <div className="sidebar-item"><SettingsIcon size={20} /> Configurações</div>
            </aside>

            <div className="admin-main">
                <header className="admin-header">
                    <h2>CRM & Gestor Master</h2>
                    <div className="admin-badge">ADMIN MODE</div>
                </header>

                <section className="stats-row">
                    {stats.map((stat, i) => (
                        <div key={i} className="stat-card glass animate-fade" style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="stat-icon">{stat.icon}</div>
                            <div className="stat-info">
                                <span className="stat-label">{stat.label}</span>
                                <span className="stat-value">{stat.value}</span>
                            </div>
                        </div>
                    ))}
                </section>

                <section className="user-table-section glass animate-fade">
                    <h3>Gestão de Usuários</h3>
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>E-mail</th>
                                <th>Plano</th>
                                <th>Status</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u.id}>
                                    <td>{u.name}</td>
                                    <td>{u.email}</td>
                                    <td><span className={`plan-badge ${u.plan.toLowerCase()}`}>{u.plan}</span></td>
                                    <td>{u.status}</td>
                                    <td>
                                        <button className="btn-table">Editar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </div>
        </div>
    );
};

export default AdminPortal;
