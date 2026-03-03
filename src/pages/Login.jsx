import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    Crown,
    Phone,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Sparkles,
    Shield,
    MessageSquare
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'
import './Auth.css'

function Login() {
    const navigate = useNavigate()
    const { login, loginWithOTP } = useAuth()
    const [loginMethod, setLoginMethod] = useState('password')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [otp, setOtp] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [otpSent, setOtpSent] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const particles = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${6 + Math.random() * 4}s`
    }))

    const handleSendOtp = async () => {
        if (phone.length >= 10) {
            setIsLoading(true)
            setError('')
            try {
                await authAPI.sendOTP(phone)
                setOtpSent(true)
            } catch (err) {
                setError(err.message)
            }
            setIsLoading(false)
        }
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        try {
            if (loginMethod === 'password') {
                await login(phone, password)
            } else {
                // First verify OTP, then login
                await authAPI.verifyOTP(phone, otp)
                await loginWithOTP(phone)
            }
            navigate('/dashboard')
        } catch (err) {
            setError(err.message)
        }
        setIsLoading(false)
    }

    return (
        <div className="auth-page">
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

            <div className="bg-grid"></div>

            <div className="auth-container">
                <div className="auth-branding">
                    <div className="auth-branding-content">
                        <div className="auth-logo">
                            <Crown size={32} />
                        </div>
                        <h1>CreditLens</h1>
                        <p className="auth-tagline">Unlock credit without traditional paperwork</p>

                        <div className="auth-features">
                            <div className="auth-feature">
                                <Shield size={20} />
                                <span>Secure & Encrypted</span>
                            </div>
                            <div className="auth-feature">
                                <Sparkles size={20} />
                                <span>AI-Powered Analysis</span>
                            </div>
                            <div className="auth-feature">
                                <MessageSquare size={20} />
                                <span>24/7 Support</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="auth-form-container">
                    <div className="auth-form-card card">
                        <div className="auth-form-header">
                            <h2>Welcome Back</h2>
                            <p>Sign in to access your Credit Score</p>
                        </div>

                        {error && <div className="auth-error">{error}</div>}

                        <div className="login-method-toggle">
                            <button
                                className={`method-btn ${loginMethod === 'password' ? 'active' : ''}`}
                                onClick={() => setLoginMethod('password')}
                            >
                                <Lock size={16} />
                                Password
                            </button>
                            <button
                                className={`method-btn ${loginMethod === 'otp' ? 'active' : ''}`}
                                onClick={() => setLoginMethod('otp')}
                            >
                                <MessageSquare size={16} />
                                OTP
                            </button>
                        </div>

                        <form onSubmit={handleLogin}>
                            <div className="input-group">
                                <div className="input-icon">
                                    <Phone size={18} />
                                </div>
                                <input
                                    type="tel"
                                    placeholder="Phone Number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    maxLength={10}
                                />
                                <span className="input-prefix">+91</span>
                            </div>

                            {loginMethod === 'password' ? (
                                <div className="input-group">
                                    <div className="input-icon">
                                        <Lock size={18} />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="input-action"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            ) : (
                                <div className="otp-section">
                                    {!otpSent ? (
                                        <button
                                            type="button"
                                            className="btn btn-secondary send-otp-btn"
                                            onClick={handleSendOtp}
                                            disabled={phone.length < 10 || isLoading}
                                        >
                                            {isLoading ? 'Sending...' : 'Send OTP'}
                                        </button>
                                    ) : (
                                        <div className="otp-input-group">
                                            <p className="otp-sent-text">OTP sent to +91 {phone}</p>
                                            <div className="otp-inputs">
                                                {[0, 1, 2, 3, 4, 5].map((idx) => (
                                                    <input
                                                        key={idx}
                                                        type="text"
                                                        maxLength={1}
                                                        className="otp-digit"
                                                        value={otp[idx] || ''}
                                                        onChange={(e) => {
                                                            const newOtp = otp.split('')
                                                            newOtp[idx] = e.target.value
                                                            setOtp(newOtp.join(''))
                                                            if (e.target.value && e.target.nextSibling) {
                                                                e.target.nextSibling.focus()
                                                            }
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                            <button type="button" className="resend-otp" onClick={handleSendOtp}>
                                                Resend OTP
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}

                            {loginMethod === 'password' && (
                                <button
                                    type="button"
                                    className="forgot-password"
                                    onClick={() => {
                                        setLoginMethod('otp')
                                        setError('')
                                    }}
                                >
                                    Forgot Password? Login with OTP
                                </button>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary btn-lg auth-submit"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <span className="loading-spinner"></span>
                                ) : (
                                    <>
                                        Sign In <ArrowRight size={20} />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="auth-divider">
                            <span>or</span>
                        </div>

                        <p className="auth-switch">
                            Don't have an account? <Link to="/signup">Create Account</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
