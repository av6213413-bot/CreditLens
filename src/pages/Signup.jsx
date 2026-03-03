import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    Crown,
    Phone,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    User,
    Mail,
    CheckCircle,
    Sparkles,
    Shield,
    CreditCard
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'
import './Auth.css'

function Signup() {
    const navigate = useNavigate()
    const { signup } = useAuth()
    const [step, setStep] = useState(1)
    const [phone, setPhone] = useState('')
    const [otp, setOtp] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [agreedToTerms, setAgreedToTerms] = useState(false)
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
                setStep(2)
            } catch (err) {
                setError(err.message)
            }
            setIsLoading(false)
        }
    }

    const handleVerifyOtp = async () => {
        if (otp.length === 6) {
            setIsLoading(true)
            setError('')
            try {
                await authAPI.verifyOTP(phone, otp)
                setStep(3)
            } catch (err) {
                setError(err.message)
            }
            setIsLoading(false)
        }
    }

    const handleSignup = async (e) => {
        e.preventDefault()
        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        setIsLoading(true)
        setError('')
        try {
            await signup({ phone, name, email, password })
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
                        <p className="auth-tagline">Join 50,000+ gig workers accessing credit</p>

                        <div className="auth-features">
                            <div className="auth-feature">
                                <Shield size={20} />
                                <span>Bank-grade Security</span>
                            </div>
                            <div className="auth-feature">
                                <Sparkles size={20} />
                                <span>Instant Credit Score</span>
                            </div>
                            <div className="auth-feature">
                                <CreditCard size={20} />
                                <span>Pre-approved Loans</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="auth-form-container">
                    <div className="auth-form-card card">
                        <div className="auth-form-header">
                            <h2>Create Account</h2>
                            <p>Start your journey to better credit access</p>
                        </div>

                        {error && <div className="auth-error">{error}</div>}

                        <div className="signup-progress">
                            <div className={`progress-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                                <div className="step-circle">
                                    {step > 1 ? <CheckCircle size={16} /> : '1'}
                                </div>
                                <span>Phone</span>
                            </div>
                            <div className="progress-line"></div>
                            <div className={`progress-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
                                <div className="step-circle">
                                    {step > 2 ? <CheckCircle size={16} /> : '2'}
                                </div>
                                <span>Verify</span>
                            </div>
                            <div className="progress-line"></div>
                            <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
                                <div className="step-circle">3</div>
                                <span>Details</span>
                            </div>
                        </div>

                        {step === 1 && (
                            <div className="signup-step">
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

                                <button
                                    type="button"
                                    className="btn btn-primary btn-lg auth-submit"
                                    onClick={handleSendOtp}
                                    disabled={phone.length < 10 || isLoading}
                                >
                                    {isLoading ? (
                                        <span className="loading-spinner"></span>
                                    ) : (
                                        <>
                                            Send OTP <ArrowRight size={20} />
                                        </>
                                    )}
                                </button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="signup-step">
                                <p className="otp-sent-text">Enter OTP sent to +91 {phone}</p>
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

                                <button
                                    type="button"
                                    className="btn btn-primary btn-lg auth-submit"
                                    onClick={handleVerifyOtp}
                                    disabled={otp.length < 6 || isLoading}
                                >
                                    {isLoading ? (
                                        <span className="loading-spinner"></span>
                                    ) : (
                                        <>
                                            Verify OTP <ArrowRight size={20} />
                                        </>
                                    )}
                                </button>

                                <button type="button" className="resend-otp" onClick={handleSendOtp}>
                                    Resend OTP
                                </button>
                            </div>
                        )}

                        {step === 3 && (
                            <form onSubmit={handleSignup} className="signup-step">
                                <div className="input-group">
                                    <div className="input-icon">
                                        <User size={18} />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="input-group">
                                    <div className="input-icon">
                                        <Mail size={18} />
                                    </div>
                                    <input
                                        type="email"
                                        placeholder="Email Address (Optional)"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>

                                <div className="input-group">
                                    <div className="input-icon">
                                        <Lock size={18} />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Create Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        minLength={6}
                                    />
                                    <button
                                        type="button"
                                        className="input-action"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>

                                <div className="input-group">
                                    <div className="input-icon">
                                        <Lock size={18} />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Confirm Password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <label className="terms-checkbox">
                                    <input
                                        type="checkbox"
                                        checked={agreedToTerms}
                                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                                    />
                                    <span>I agree to the Terms of Service and Privacy Policy</span>
                                </label>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg auth-submit"
                                    disabled={!agreedToTerms || isLoading}
                                >
                                    {isLoading ? (
                                        <span className="loading-spinner"></span>
                                    ) : (
                                        <>
                                            Create Account <ArrowRight size={20} />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}

                        <div className="auth-divider">
                            <span>or</span>
                        </div>

                        <p className="auth-switch">
                            Already have an account? <Link to="/login">Sign In</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup
