import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
    Upload as UploadIcon,
    FileText,
    Zap,
    CheckCircle,
    ArrowRight,
    Loader2,
    Crown,
    Sparkles,
    Shield,
    Home
} from 'lucide-react'
import { mockTransactions, mockUserProfile } from '../data/mockTransactions'
import './Upload.css'

function Upload() {
    const navigate = useNavigate()
    const [isDragging, setIsDragging] = useState(false)
    const [isProcessing, setIsProcessing] = useState(false)
    const [processingStep, setProcessingStep] = useState(0)

    const processingSteps = [
        "Reading transaction data...",
        "Analyzing income patterns...",
        "Calculating spending habits...",
        "Generating Credit Score...",
        "Preparing your dashboard..."
    ]

    // Generate particles
    const particles = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${6 + Math.random() * 4}s`
    }))

    const handleDragOver = (e) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = () => {
        setIsDragging(false)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setIsDragging(false)
        startProcessing()
    }

    const handleFileSelect = () => {
        startProcessing()
    }

    const handleDemoClick = () => {
        startProcessing()
    }

    const startProcessing = () => {
        setIsProcessing(true)
        setProcessingStep(0)

        const stepInterval = setInterval(() => {
            setProcessingStep(prev => {
                if (prev >= processingSteps.length - 1) {
                    clearInterval(stepInterval)
                    localStorage.setItem('creditScoreData', JSON.stringify({
                        transactions: mockTransactions,
                        profile: mockUserProfile
                    }))
                    setTimeout(() => navigate('/dashboard'), 500)
                    return prev
                }
                return prev + 1
            })
        }, 800)
    }

    if (isProcessing) {
        return (
            <div className="upload-page">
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
                <div className="processing-container">
                    <div className="processing-card card animate-glow">
                        <div className="processing-icon">
                            <div className="processing-icon-ring"></div>
                            <Sparkles size={48} />
                        </div>
                        <h2>Analyzing Your Transactions</h2>
                        <p className="processing-subtitle">Our AI is working its magic...</p>
                        <div className="processing-steps">
                            {processingSteps.map((step, i) => (
                                <div
                                    key={i}
                                    className={`processing-step ${i < processingStep ? 'completed' : ''} ${i === processingStep ? 'active' : ''}`}
                                >
                                    {i < processingStep ? (
                                        <CheckCircle size={20} className="step-icon completed" />
                                    ) : i === processingStep ? (
                                        <Loader2 size={20} className="step-icon spinning" />
                                    ) : (
                                        <div className="step-icon pending"></div>
                                    )}
                                    <span>{step}</span>
                                </div>
                            ))}
                        </div>
                        <div className="processing-bar">
                            <div
                                className="processing-bar-fill"
                                style={{ width: `${((processingStep + 1) / processingSteps.length) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="upload-page">
            <div className="liquid-bg">
                <div className="liquid-blob liquid-blob-1"></div>
                <div className="liquid-blob liquid-blob-2"></div>
                <div className="liquid-blob liquid-blob-3"></div>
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

            {/* Back Link */}
            <Link to="/" className="back-home">
                <Home size={18} />
                <span>Back to Home</span>
            </Link>

            <div className="upload-container">
                <div className="upload-header">
                    <div className="upload-logo">
                        <Crown size={24} />
                    </div>
                    <h1>Upload Your <span className="text-gradient">UPI Statement</span></h1>
                    <p>We'll analyze your transaction history to generate your Credit Score</p>
                </div>

                <div
                    className={`upload-zone card ${isDragging ? 'dragging' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    <div className="upload-zone-content">
                        <div className="upload-icon">
                            <UploadIcon size={48} />
                        </div>
                        <h3>Drag & drop your UPI statement</h3>
                        <p>Supports PDF or CSV exports from GPay, PhonePe, Paytm</p>
                        <div className="upload-divider">
                            <span>or</span>
                        </div>
                        <button className="btn btn-primary" onClick={handleFileSelect}>
                            <FileText size={18} />
                            Browse Files
                        </button>
                    </div>
                </div>

                <div className="upload-demo">
                    <div className="demo-card card" onClick={handleDemoClick}>
                        <div className="demo-icon">
                            <Zap size={24} />
                        </div>
                        <div className="demo-content">
                            <h4>Try with Demo Data</h4>
                            <p>Experience the platform with sample gig worker transactions</p>
                        </div>
                        <ArrowRight size={20} className="demo-arrow" />
                    </div>
                </div>

                <div className="upload-security">
                    <div className="security-badges">
                        <div className="security-badge">
                            <Shield size={16} />
                            <span>256-bit Encryption</span>
                        </div>
                        <div className="security-badge">
                            <CheckCircle size={16} />
                            <span>Data Never Shared</span>
                        </div>
                        <div className="security-badge">
                            <CheckCircle size={16} />
                            <span>RBI Compliant</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Upload
