import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
    return (
        <header className="header glass">
            <div className="container header-content">
                <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
                    <span className="logo-icon">🍎</span>
                    <span className="logo-text">Frutai</span>
                </Link>
                <nav className="nav">
                    <a href="#features">Recursos</a>
                    <Link to="/support">Suporte</Link>
                    <Link to="/auth">Portais</Link>
                </nav>
                <div className="actions">
                    <Link to="/auth" className="btn btn-secondary">Entrar</Link>
                    <Link to="/auth" className="btn btn-primary">Assinar R$ 4,90</Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
