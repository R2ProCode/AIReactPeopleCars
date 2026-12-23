import { NavLink, Link } from 'react-router-dom';
import Icon from './Icon';

export default function Layout({ children }) {
    return (
        <>
            <header className="site-header">
                <nav className="shell nav-inner" aria-label="Main navigation">
                    <Link className="brand" to="/">
                        <span className="brand-mark"><Icon name="car" /></span>
                        <span>Motorfolio</span>
                    </Link>
                    <div className="nav-links">
                        <NavLink to="/" end>People</NavLink>
                        <NavLink to="/people/add">Add person</NavLink>
                    </div>
                    <span className="nav-caption"><span className="status-dot" /> Directory workspace</span>
                </nav>
            </header>
            <main className="shell main-content">{children}</main>
            <footer className="site-footer shell">Motorfolio <span>·</span> People &amp; vehicle directory</footer>
        </>
    );
}
