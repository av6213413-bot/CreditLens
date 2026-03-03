import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Bell,
    Lock,
    Shield,
    Smartphone,
    Moon,
    Globe,
    CreditCard,
    Eye,
    EyeOff,
    ChevronRight,
    X,
    Check,
    AlertTriangle,
    Sun,
    Mail,
    MessageSquare,
    Megaphone,
    Fingerprint,
    Key,
    Monitor,
    Palette,
    Trash2,
    Settings as SettingsIcon
} from 'lucide-react'
import { userAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import './Settings.css'

function Settings() {
    const navigate = useNavigate()
    const { logout } = useAuth()
    const { setThemeMode } = useTheme()
    const [loading, setLoading] = useState(true)
    const [settings, setSettings] = useState({
        notifications: {
            email: true,
            push: true,
            sms: false,
            marketing: false
        },
        security: {
            twoFactor: false,
            biometric: false
        },
        preferences: {
            language: 'en',
            theme: 'dark'
        }
    })

    // Modal states
    const [showPasswordModal, setShowPasswordModal] = useState(false)
    const [showDevicesModal, setShowDevicesModal] = useState(false)
    const [showLanguageModal, setShowLanguageModal] = useState(false)
    const [showThemeModal, setShowThemeModal] = useState(false)
    const [showPaymentModal, setShowPaymentModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    
    // Password form
    const [passwordForm, setPasswordForm] = useState({
        current: '',
        new: '',
        confirm: ''
    })
    const [showPassword, setShowPassword] = useState(false)
    const [passwordError, setPasswordError] = useState('')
    const [passwordSuccess, setPasswordSuccess] = useState(false)

    // Mock devices data
    const [devices] = useState([
        { id: 1, name: 'Chrome on Windows', location: 'Mumbai, India', lastActive: 'Active now', current: true },
        { id: 2, name: 'Safari on iPhone', location: 'Mumbai, India', lastActive: '2 hours ago', current: false },
        { id: 3, name: 'Firefox on MacOS', location: 'Delhi, India', lastActive: '3 days ago', current: false },
    ])

    // Languages
    const languages = [
        { code: 'en', name: 'English', flag: '🇺🇸' },
        { code: 'hi', name: 'हिंदी (Hindi)', flag: '🇮🇳' },
        { code: 'ta', name: 'தமிழ் (Tamil)', flag: '🇮🇳' },
        { code: 'te', name: 'తెలుగు (Telugu)', flag: '🇮🇳' },
        { code: 'mr', name: 'मराठी (Marathi)', flag: '🇮🇳' },
    ]

    // Themes
    const themes = [
        { id: 'dark', name: 'Dark Mode', desc: 'Easy on the eyes', icon: <Moon size={20} /> },
        { id: 'light', name: 'Light Mode', desc: 'Classic bright look', icon: <Sun size={20} /> },
    ]

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                setLoading(true)
                const res = await userAPI.getSettings()
                if (res.success && res.settings) {
                    setSettings(res.settings)
                    if (res.settings.preferences?.theme) {
                        setThemeMode(res.settings.preferences.theme)
                    }
                }
            } catch (error) {
                console.error('Failed to fetch settings:', error)
            } finally {
                setLoading(false)
            }
        }
        fetchSettings()
    }, [setThemeMode])

    const updateSettings = async (newSettings) => {
        try {
            setSettings(newSettings)
            await userAPI.updateSettings(newSettings)
        } catch (error) {
            console.error('Failed to update settings:', error)
        }
    }

    const toggleNotification = (key) => {
        const newSettings = {
            ...settings,
            notifications: { ...settings.notifications, [key]: !settings.notifications[key] }
        }
        updateSettings(newSettings)
    }

    const toggleSecurity = (key) => {
        const newSettings = {
            ...settings,
            security: { ...settings.security, [key]: !settings.security[key] }
        }
        updateSettings(newSettings)
    }

    const handlePasswordChange = async () => {
        setPasswordError('')
        if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
            setPasswordError('All fields are required')
            return
        }
        if (passwordForm.new.length < 6) {
            setPasswordError('New password must be at least 6 characters')
            return
        }
        if (passwordForm.new !== passwordForm.confirm) {
            setPasswordError('New passwords do not match')
            return
        }
        try {
            await userAPI.changePassword(passwordForm.current, passwordForm.new)
            setPasswordSuccess(true)
            setTimeout(() => {
                setShowPasswordModal(false)
                setPasswordSuccess(false)
                setPasswordForm({ current: '', new: '', confirm: '' })
            }, 1500)
        } catch (error) {
            setPasswordError(error.message || 'Failed to change password')
        }
    }

    const handleLanguageChange = (langCode) => {
        const newSettings = { ...settings, preferences: { ...settings.preferences, language: langCode } }
        updateSettings(newSettings)
        setShowLanguageModal(false)
    }

    const handleThemeChange = (themeId) => {
        const newSettings = { ...settings, preferences: { ...settings.preferences, theme: themeId } }
        updateSettings(newSettings)
        setThemeMode(themeId)
        setShowThemeModal(false)
    }

    const handleDeleteAccount = () => {
        logout()
        navigate('/')
    }

    const getLanguageName = (code) => languages.find(l => l.code === code)?.name || 'English'
    const getLanguageFlag = (code) => languages.find(l => l.code === code)?.flag || '🇺🇸'

    if (loading) {
        return (
            <div className="settings-page loading-state">
                <div className="loading-spinner"></div>
            </div>
        )
    }

    return (
        <div className="settings-page">
            {/* Settings Header */}
            <div className="settings-header">
                <div className="settings-header-icon">
                    <SettingsIcon size={28} />
                </div>
                <div className="settings-header-text">
                    <h1>Settings</h1>
                    <p>Manage your account preferences and security</p>
                </div>
            </div>

            <div className="settings-grid">
                {/* Left Column */}
                <div className="settings-column">
                    {/* Notifications */}
                    <div className="settings-section card">
                        <div className="section-header">
                            <div className="section-icon notifications">
                                <Bell size={20} />
                            </div>
                            <div>
                                <h3>Notifications</h3>
                                <p>Choose how you want to be notified</p>
                            </div>
                        </div>
                        <div className="settings-list">
                            <div className="setting-item">
                                <div className="setting-icon-wrapper">
                                    <Mail size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">Email Notifications</span>
                                    <span className="setting-desc">Get updates via email</span>
                                </div>
                                <label className="toggle-switch">
                                    <input 
                                        type="checkbox" 
                                        checked={settings.notifications.email}
                                        onChange={() => toggleNotification('email')}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                            <div className="setting-item">
                                <div className="setting-icon-wrapper">
                                    <Bell size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">Push Notifications</span>
                                    <span className="setting-desc">Browser push alerts</span>
                                </div>
                                <label className="toggle-switch">
                                    <input 
                                        type="checkbox" 
                                        checked={settings.notifications.push}
                                        onChange={() => toggleNotification('push')}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                            <div className="setting-item">
                                <div className="setting-icon-wrapper">
                                    <MessageSquare size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">SMS Alerts</span>
                                    <span className="setting-desc">Important updates via SMS</span>
                                </div>
                                <label className="toggle-switch">
                                    <input 
                                        type="checkbox" 
                                        checked={settings.notifications.sms}
                                        onChange={() => toggleNotification('sms')}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                            <div className="setting-item">
                                <div className="setting-icon-wrapper">
                                    <Megaphone size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">Marketing</span>
                                    <span className="setting-desc">Offers and promotions</span>
                                </div>
                                <label className="toggle-switch">
                                    <input 
                                        type="checkbox" 
                                        checked={settings.notifications.marketing}
                                        onChange={() => toggleNotification('marketing')}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Preferences */}
                    <div className="settings-section card">
                        <div className="section-header">
                            <div className="section-icon preferences">
                                <Palette size={20} />
                            </div>
                            <div>
                                <h3>Preferences</h3>
                                <p>Customize your experience</p>
                            </div>
                        </div>
                        <div className="settings-list">
                            <div className="setting-item clickable" onClick={() => setShowLanguageModal(true)}>
                                <div className="setting-icon-wrapper">
                                    <Globe size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">Language</span>
                                    <span className="setting-desc">App display language</span>
                                </div>
                                <div className="setting-value">
                                    <span className="value-flag">{getLanguageFlag(settings.preferences.language)}</span>
                                    <span>{getLanguageName(settings.preferences.language).split(' ')[0]}</span>
                                    <ChevronRight size={18} />
                                </div>
                            </div>
                            <div className="setting-item clickable" onClick={() => setShowThemeModal(true)}>
                                <div className="setting-icon-wrapper">
                                    {settings.preferences.theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">Theme</span>
                                    <span className="setting-desc">Light or dark mode</span>
                                </div>
                                <div className="setting-value">
                                    <span className="theme-badge">{settings.preferences.theme === 'dark' ? '🌙' : '☀️'}</span>
                                    <span>{settings.preferences.theme === 'dark' ? 'Dark' : 'Light'}</span>
                                    <ChevronRight size={18} />
                                </div>
                            </div>
                            <div className="setting-item clickable" onClick={() => setShowPaymentModal(true)}>
                                <div className="setting-icon-wrapper">
                                    <CreditCard size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">Payment Methods</span>
                                    <span className="setting-desc">Manage your cards & UPI</span>
                                </div>
                                <div className="setting-value">
                                    <span className="payment-count">2 saved</span>
                                    <ChevronRight size={18} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="settings-column">
                    {/* Security */}
                    <div className="settings-section card">
                        <div className="section-header">
                            <div className="section-icon security">
                                <Shield size={20} />
                            </div>
                            <div>
                                <h3>Security</h3>
                                <p>Protect your account</p>
                            </div>
                        </div>
                        <div className="settings-list">
                            <div className="setting-item">
                                <div className="setting-icon-wrapper">
                                    <Key size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">Two-Factor Auth</span>
                                    <span className="setting-desc">Extra layer of security</span>
                                </div>
                                <label className="toggle-switch">
                                    <input 
                                        type="checkbox" 
                                        checked={settings.security.twoFactor}
                                        onChange={() => toggleSecurity('twoFactor')}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                            <div className="setting-item">
                                <div className="setting-icon-wrapper">
                                    <Fingerprint size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">Biometric Login</span>
                                    <span className="setting-desc">Fingerprint or Face ID</span>
                                </div>
                                <label className="toggle-switch">
                                    <input 
                                        type="checkbox" 
                                        checked={settings.security.biometric}
                                        onChange={() => toggleSecurity('biometric')}
                                    />
                                    <span className="toggle-slider"></span>
                                </label>
                            </div>
                            <div className="setting-item clickable" onClick={() => setShowPasswordModal(true)}>
                                <div className="setting-icon-wrapper">
                                    <Lock size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">Change Password</span>
                                    <span className="setting-desc">Update your password</span>
                                </div>
                                <ChevronRight size={18} className="chevron" />
                            </div>
                            <div className="setting-item clickable" onClick={() => setShowDevicesModal(true)}>
                                <div className="setting-icon-wrapper">
                                    <Monitor size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title">Active Sessions</span>
                                    <span className="setting-desc">{devices.length} devices logged in</span>
                                </div>
                                <div className="setting-value">
                                    <span className="device-count">{devices.length}</span>
                                    <ChevronRight size={18} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="settings-section card danger">
                        <div className="section-header">
                            <div className="section-icon danger">
                                <AlertTriangle size={20} />
                            </div>
                            <div>
                                <h3>Danger Zone</h3>
                                <p>Irreversible actions</p>
                            </div>
                        </div>
                        <div className="settings-list">
                            <div className="setting-item clickable danger" onClick={() => setShowDeleteModal(true)}>
                                <div className="setting-icon-wrapper danger">
                                    <Trash2 size={18} />
                                </div>
                                <div className="setting-info">
                                    <span className="setting-title danger-text">Delete Account</span>
                                    <span className="setting-desc">Permanently remove your data</span>
                                </div>
                                <ChevronRight size={18} className="chevron danger" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Password Modal */}
            {showPasswordModal && (
                <div className="settings-modal-overlay" onClick={() => setShowPasswordModal(false)}>
                    <div className="settings-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <div className="modal-icon"><Lock size={24} /></div>
                            <div>
                                <h3>Change Password</h3>
                                <p>Create a strong, unique password</p>
                            </div>
                            <button className="modal-close" onClick={() => setShowPasswordModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        {passwordSuccess ? (
                            <div className="modal-success">
                                <div className="success-icon"><Check size={32} /></div>
                                <h4>Password Updated!</h4>
                                <p>Your password has been changed successfully</p>
                            </div>
                        ) : (
                            <div className="modal-body">
                                {passwordError && <div className="modal-error"><AlertTriangle size={16} /> {passwordError}</div>}
                                <div className="form-group">
                                    <label>Current Password</label>
                                    <div className="password-input">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={passwordForm.current}
                                            onChange={e => setPasswordForm({...passwordForm, current: e.target.value})}
                                            placeholder="Enter current password"
                                        />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)}>
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>New Password</label>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={passwordForm.new}
                                        onChange={e => setPasswordForm({...passwordForm, new: e.target.value})}
                                        placeholder="Enter new password"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Confirm Password</label>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={passwordForm.confirm}
                                        onChange={e => setPasswordForm({...passwordForm, confirm: e.target.value})}
                                        placeholder="Confirm new password"
                                    />
                                </div>
                                <button className="modal-btn primary" onClick={handlePasswordChange}>
                                    Update Password
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Devices Modal */}
            {showDevicesModal && (
                <div className="settings-modal-overlay" onClick={() => setShowDevicesModal(false)}>
                    <div className="settings-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <div className="modal-icon"><Monitor size={24} /></div>
                            <div>
                                <h3>Active Sessions</h3>
                                <p>Manage your logged in devices</p>
                            </div>
                            <button className="modal-close" onClick={() => setShowDevicesModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="devices-list">
                                {devices.map(device => (
                                    <div key={device.id} className={`device-item ${device.current ? 'current' : ''}`}>
                                        <div className="device-icon-wrapper">
                                            <Smartphone size={20} />
                                        </div>
                                        <div className="device-info">
                                            <span className="device-name">
                                                {device.name}
                                                {device.current && <span className="current-badge">Current</span>}
                                            </span>
                                            <span className="device-details">{device.location} • {device.lastActive}</span>
                                        </div>
                                        {!device.current && (
                                            <button className="device-logout">Sign out</button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Language Modal */}
            {showLanguageModal && (
                <div className="settings-modal-overlay" onClick={() => setShowLanguageModal(false)}>
                    <div className="settings-modal small" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <div className="modal-icon"><Globe size={24} /></div>
                            <div>
                                <h3>Select Language</h3>
                                <p>Choose your preferred language</p>
                            </div>
                            <button className="modal-close" onClick={() => setShowLanguageModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="option-list">
                                {languages.map(lang => (
                                    <div
                                        key={lang.code}
                                        className={`option-item ${settings.preferences.language === lang.code ? 'selected' : ''}`}
                                        onClick={() => handleLanguageChange(lang.code)}
                                    >
                                        <span className="option-flag">{lang.flag}</span>
                                        <span className="option-name">{lang.name}</span>
                                        {settings.preferences.language === lang.code && <Check size={18} className="check-icon" />}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Theme Modal */}
            {showThemeModal && (
                <div className="settings-modal-overlay" onClick={() => setShowThemeModal(false)}>
                    <div className="settings-modal small" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <div className="modal-icon"><Palette size={24} /></div>
                            <div>
                                <h3>Select Theme</h3>
                                <p>Choose your visual preference</p>
                            </div>
                            <button className="modal-close" onClick={() => setShowThemeModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="theme-options">
                                {themes.map(t => (
                                    <div
                                        key={t.id}
                                        className={`theme-card ${settings.preferences.theme === t.id ? 'selected' : ''}`}
                                        onClick={() => handleThemeChange(t.id)}
                                    >
                                        <div className={`theme-preview ${t.id}`}>
                                            {t.icon}
                                        </div>
                                        <span className="theme-name">{t.name}</span>
                                        <span className="theme-desc">{t.desc}</span>
                                        {settings.preferences.theme === t.id && (
                                            <div className="theme-check"><Check size={16} /></div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Payment Modal */}
            {showPaymentModal && (
                <div className="settings-modal-overlay" onClick={() => setShowPaymentModal(false)}>
                    <div className="settings-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <div className="modal-icon"><CreditCard size={24} /></div>
                            <div>
                                <h3>Payment Methods</h3>
                                <p>Manage your saved payment options</p>
                            </div>
                            <button className="modal-close" onClick={() => setShowPaymentModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="payment-methods">
                                <div className="payment-item">
                                    <div className="payment-card-icon">💳</div>
                                    <div className="payment-info">
                                        <span className="payment-name">HDFC Bank •••• 4521</span>
                                        <span className="payment-type">Debit Card • Expires 12/26</span>
                                    </div>
                                    <span className="payment-default">Default</span>
                                </div>
                                <div className="payment-item">
                                    <div className="payment-card-icon">📱</div>
                                    <div className="payment-info">
                                        <span className="payment-name">UPI - user@okaxis</span>
                                        <span className="payment-type">UPI ID</span>
                                    </div>
                                </div>
                            </div>
                            <button className="modal-btn secondary add-payment">
                                <CreditCard size={18} /> Add Payment Method
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Modal */}
            {showDeleteModal && (
                <div className="settings-modal-overlay" onClick={() => setShowDeleteModal(false)}>
                    <div className="settings-modal danger" onClick={e => e.stopPropagation()}>
                        <div className="modal-header danger">
                            <div className="modal-icon danger"><AlertTriangle size={24} /></div>
                            <div>
                                <h3>Delete Account</h3>
                                <p>This action cannot be undone</p>
                            </div>
                            <button className="modal-close" onClick={() => setShowDeleteModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="delete-warning">
                                <div className="warning-icon"><AlertTriangle size={48} /></div>
                                <h4>Are you absolutely sure?</h4>
                                <p>This will permanently delete your account and all associated data including your Credit Score, transaction history, and loan records.</p>
                            </div>
                            <div className="delete-actions">
                                <button className="modal-btn secondary" onClick={() => setShowDeleteModal(false)}>
                                    Cancel
                                </button>
                                <button className="modal-btn danger" onClick={handleDeleteAccount}>
                                    <Trash2 size={18} /> Delete Account
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Settings
