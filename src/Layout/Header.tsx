import { NavLink } from 'react-router';
import './Header.css';

const NAV_GROUPS = [
    {
        label: 'Zustand',
        links: [
            { to: '/', label: 'Sync', end: true },
            { to: '/Zustand-Async', label: 'Async' },
        ],
    },
    {
        label: 'Jotai',
        links: [
            { to: '/Jotai-Sync', label: 'Sync' },
            { to: '/Jotai-Async', label: 'Async' },
        ],
    },
    {
        label: 'Redux',
        links: [
            { to: '/Redux-Sync', label: 'Sync' },
            { to: '/Redux-Async', label: 'Async' },
        ],
    },
];

const Header = () => {
    return (
        <header className="site-header">
            <div className="header-inner">
                <NavLink to="/" end className="header-brand">
                    <span className="brand-badge">SM</span>
                    <span>State Lab</span>
                </NavLink>

                <nav className="header-nav" aria-label="Main navigation">
                    {NAV_GROUPS.map((group) => (
                        <div key={group.label} className="nav-group">
                            <span className="nav-group-label">{group.label}</span>
                            {group.links.map((link) => (
                                <NavLink
                                    key={link.to}
                                    to={link.to}
                                    end={link.end}
                                    className={({ isActive }) =>
                                        isActive ? 'nav-link active' : 'nav-link'
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            ))}
                        </div>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Header;
