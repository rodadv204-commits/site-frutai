import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
    const scans = [
        { id: 1, name: 'Manga Tommy', status: 'Madura', date: '28/02/2026', img: '🍎' },
        { id: 2, name: 'Banana Nanica', status: 'Verde', date: '27/02/2026', img: '🍌' },
        { id: 3, name: 'Morango', status: 'Fresco', date: '25/02/2026', img: '🍓' },
    ];

    return (
        <div className="dashboard glass">
            <div className="dashboard-header">
                <h2>Seus Scans Premium</h2>
                <span className="sync-status">✅ Sincronizado</span>
            </div>
            <div className="scans-grid">
                {scans.map(scan => (
                    <div key={scan.id} className="scan-card-mini">
                        <span className="scan-icon">{scan.img}</span>
                        <div className="scan-info">
                            <h4>{scan.name}</h4>
                            <p>{scan.status} • {scan.date}</p>
                        </div>
                    </div>
                ))}
            </div>
            <button className="btn btn-secondary w-full">Ver Histórico Completo</button>
        </div>
    );
};

export default Dashboard;
