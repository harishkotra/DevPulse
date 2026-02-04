import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, Bookmark, Settings, User } from 'lucide-react';

const NavItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
    >
        <Icon size={24} strokeWidth={2} />
        <span className="nav-label">{label}</span>
    </NavLink>
);

export const AppShell = () => {
    return (
        <div className="app-shell">
            {/* Main Content Area */}
            <main className="main-content">
                <div className="container">
                    <Outlet />
                </div>
            </main>

            {/* Navigation Bar */}
            <nav className="nav-bar safe-area-bottom">
                <div className="nav-container">
                    <NavItem to="/" icon={Home} label="Home" />
                    <NavItem to="/saved" icon={Bookmark} label="Saved" />
                    <NavItem to="/preferences" icon={Settings} label="Prefs" />
                    <NavItem to="/profile" icon={User} label="Profile" />
                </div>
            </nav>
        </div>
    );
};
