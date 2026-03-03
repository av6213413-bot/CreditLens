import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
    Crown,
    Menu,
    X,
    LayoutDashboard,
    User,
    Settings,
    Receipt,
    CreditCard,
    TrendingUp,
    HelpCircle,
    ArrowRight,
    LogOut,
    ChevronDown
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Navbar.css'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [showUserMenu, setShowUserMenu] = useState(false)
    const [activeLink, setActiveLink] = useState('/')
    const location = useLocation()
    const navigate = useNavigate()
    const { user, isAuthenticated, logout } = useAuth()

    // Update active link based on route
    useEffect(() => {
        setActiveLink(location.pathname)
    }, [location.pathname])

    // Public navigation (before login)
    const publicLinks = [
        { path: '/', label: 'Home' },
        { path: '#features', label: 'Features', isAnchor: true },
        { path: '#how-it-works', label: 'How It Works', isAnchor: true },
    ]

    // Authenticated navigation (after login)
    const authLinks = [
        { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
        { path: '/transactions', label: 'Transactions', icon: <Receipt size={16} /> },
        { path: '/loans', label: 'Loans', icon: <CreditCard size={16} /> },
        { path: '/insights', label: 'Insights', icon: <TrendingUp size={16} /> },
    ]

    const userMenuLinks = [
        { path: '/profile', label: 'Profile', icon: <User size={16} /> },
        { path: '/settings', label: 'Settings', icon: <Settings size={16} /> },
        { path: '/support', label: 'Support', icon: <HelpCircle size={16} /> },
    ]

    const handleLinkClick = (path) => {
        setActiveLink(path)
    }

    const handleLogout = () => {
        logout()
        setShowUserMenu(false)
        navigate('/')
    }

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo" onClick={() => handleLinkClick('/')}>
                    <div className="navbar-logo-icon">
                        <Crown size={16} />
                    </div>
                    <span>CreditLens</span>
                </Link>

                {/* Desktop Nav */}
                <div className="navbar-menu">
                    {isAuthenticated ? (
                        authLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`navbar-link ${activeLink === link.path ? 'active' : ''}`}
                                onClick={() => handleLinkClick(link.path)}
                            >
                                {link.label}
                            </Link>
                        ))
                    ) : (
                        publicLinks.map((link) => (
                            link.isAnchor ? (
                                <a
                                    key={link.path}
                                    href={link.path}
                                    className={`navbar-link ${activeLink === link.path ? 'active' : ''}`}
                                    onClick={() => handleLinkClick(link.path)}
                                >
                                    {link.label}
                                </a>
                            ) : (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`navbar-link ${activeLink === link.path ? 'active' : ''}`}
                                    onClick={() => handleLinkClick(link.path)}
                                >
                                    {link.label}
                                </Link>
                            )
                        ))
                    )}
                </div>

                <div className="navbar-actions">
                    {isAuthenticated ? (
                        <div className="user-dropdown">
                            <button
                                className="user-dropdown-trigger"
                                onClick={() => setShowUserMenu(!showUserMenu)}
                            >
                                <div className="user-avatar-small">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                                <span className="user-name-small">{user?.name || 'User'}</span>
                                <ChevronDown size={14} />
                            </button>

                            {showUserMenu && (
                                <div className="user-dropdown-menu">
                                    {userMenuLinks.map((link) => (
                                        <Link
                                            key={link.path}
                                            to={link.path}
                                            className="dropdown-item"
                                            onClick={() => setShowUserMenu(false)}
                                        >
                                            {link.icon}
                                            {link.label}
                                        </Link>
                                    ))}
                                    <div className="dropdown-divider"></div>
                                    <button className="dropdown-item logout" onClick={handleLogout}>
                                        <LogOut size={16} />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="navbar-signin">Sign In</Link>
                            <Link to="/signup" className="navbar-cta">
                                Get Started <ArrowRight size={14} />
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle */}
                <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="navbar-mobile">
                    {isAuthenticated ? (
                        <>
                            {authLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`navbar-mobile-link ${activeLink === link.path ? 'active' : ''}`}
                                    onClick={() => { handleLinkClick(link.path); setIsOpen(false) }}
                                >
                                    {link.icon}
                                    {link.label}
                                </Link>
                            ))}
                            <div className="navbar-mobile-divider"></div>
                            {userMenuLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className="navbar-mobile-link"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.icon}
                                    {link.label}
                                </Link>
                            ))}
                            <div className="navbar-mobile-divider"></div>
                            <button className="navbar-mobile-link logout" onClick={handleLogout}>
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            {publicLinks.map((link) => (
                                link.isAnchor ? (
                                    <a
                                        key={link.path}
                                        href={link.path}
                                        className={`navbar-mobile-link ${activeLink === link.path ? 'active' : ''}`}
                                        onClick={() => { handleLinkClick(link.path); setIsOpen(false) }}
                                    >
                                        {link.label}
                                    </a>
                                ) : (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        className={`navbar-mobile-link ${activeLink === link.path ? 'active' : ''}`}
                                        onClick={() => { handleLinkClick(link.path); setIsOpen(false) }}
                                    >
                                        {link.label}
                                    </Link>
                                )
                            ))}
                            <div className="navbar-mobile-actions">
                                <Link to="/login" className="btn btn-secondary" onClick={() => setIsOpen(false)}>Sign In</Link>
                                <Link to="/signup" className="btn btn-primary" onClick={() => setIsOpen(false)}>Get Started</Link>
                            </div>
                        </>
                    )}
                </div>
            )}
        </nav>
    )
}

export default Navbar
