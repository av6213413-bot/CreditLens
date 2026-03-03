import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
    Crown,
    LayoutDashboard,
    User,
    Settings,
    Receipt,
    CreditCard,
    TrendingUp,
    HelpCircle,
    LogOut,
    Bell,
    Menu,
    X
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './DashboardLayout.css'

function DashboardLayout({ children }) {
    const location = useLocation()
    const navigate = useNavigate()
    const { user, logout } = useAuth()
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [notificationsOpen, setNotificationsOpen] = useState(false)

    // Mock notifications data
    const notifications = [
        {
            id: 1,
            type: 'success',
            title: 'Loan Approved!',
            message: 'Your Premium Loan of ₹50,000 has been approved.',
            time: '2 hours ago',
            unread: true
        },
        {
            id: 2,
            type: 'info',
            title: 'Credit Score Updated',
            message: 'Your Credit Score increased by 15 points!',
            time: '5 hours ago',
            unread: true
        },
        {
            id: 3,
            type: 'warning',
            title: 'Payment Reminder',
            message: 'EMI payment of ₹8,500 due in 3 days.',
            time: '1 day ago',
            unread: true
        },
        {
            id: 4,
            type: 'info',
            title: 'New Offer Available',
            message: 'You are eligible for a Flexi Loan at 12% interest.',
            time: '2 days ago',
            unread: false
        },
        {
            id: 5,
            type: 'success',
            title: 'Transaction Synced',
            message: '12 new transactions imported successfully.',
            time: '3 days ago',
            unread: false
        }
    ]

    const unreadCount = notifications.filter(n => n.unread).length

    const navItems = [
        { path: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { path: '/transactions', icon: <Receipt size={20} />, label: 'Transactions' },
        { path: '/loans', icon: <CreditCard size={20} />, label: 'My Loans' },
        { path: '/insights', icon: <TrendingUp size={20} />, label: 'Insights' },
        { path: '/profile', icon: <User size={20} />, label: 'Profile' },
        { path: '/settings', icon: <Settings size={20} />, label: 'Settings' },
        { path: '/support', icon: <HelpCircle size={20} />, label: 'Support' },
    ]

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    // Generate particles
    const particles = Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${6 + Math.random() * 4}s`
    }))

    return (
        <div className="dashboard-layout">
            {/* Background Effects */}
            <div className="liquid-bg">
                <div className="liquid-blob liquid-blob-1"></div>
                <div className="liquid-blob liquid-blob-2"></div>
            </div>
            <div className="particles">
                {particles.map(p => (
                    <div
                        key={p.id}
                        className="particle"
                        style={{
                            left: p.left,
                            top: p.top,
                            animationDelay: p.delay,
                            animationDuration: p.duration
                        }}
                    />
                ))}
            </div>

            {/* Mobile Header */}
            <div className="mobile-header">
                <Link to="/" className="mobile-logo">
                    <div className="logo-icon">
                        <Crown size={18} />
                    </div>
                    <span>CreditLens</span>
                </Link>
                <button className="mobile-menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
                    {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Sidebar */}
            <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <Link to="/" className="sidebar-logo">
                        <div className="logo-icon">
                            <Crown size={20} />
                        </div>
                        <span>CreditLens</span>
                    </Link>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                            onClick={() => setSidebarOpen(false)}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button className="nav-item logout" onClick={handleLogout}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}

            {/* Main Content */}
            <div className="main-wrapper">
                {/* Top Header */}
                <header className="top-header">
                    <div className="header-left">
                        <h1 className="page-title">
                            {navItems.find(item => item.path === location.pathname)?.label || 'Dashboard'}
                        </h1>
                    </div>
                    <div className="header-right">
                        <div className="notification-wrapper">
                            <button className="notification-btn" onClick={() => setNotificationsOpen(!notificationsOpen)}>
                                <Bell size={20} />
                                {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
                            </button>
                            {notificationsOpen && (
                                <div className="notification-dropdown">
                                    <div className="notification-header">
                                        <h4>Notifications</h4>
                                        <span className="notification-count">{unreadCount} new</span>
                                    </div>
                                    <div className="notification-list">
                                        {notifications.map(notif => (
                                            <div key={notif.id} className={`notification-item ${notif.type} ${notif.unread ? 'unread' : ''}`}>
                                                <div className="notification-dot"></div>
                                                <div className="notification-content">
                                                    <span className="notification-title">{notif.title}</span>
                                                    <p className="notification-message">{notif.message}</p>
                                                    <span className="notification-time">{notif.time}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="notification-footer">
                                        <button onClick={() => setNotificationsOpen(false)}>Mark all as read</button>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="user-menu" onClick={() => navigate('/profile')} style={{ cursor: 'pointer' }}>
                            <div className="user-avatar">
                                {user?.avatar ? (
                                    <img src={user.avatar} alt="Profile" className="user-avatar-img" />
                                ) : (
                                    user?.name?.charAt(0) || 'U'
                                )}
                            </div>
                            <div className="user-info">
                                <span className="user-name">{user?.name || 'User'}</span>
                                <span className="user-score">Score: {user?.creditScore || 500}</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="page-content">
                    {children}
                </main>
            </div>
        </div>
    )
}

export default DashboardLayout
